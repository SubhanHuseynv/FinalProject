using AutoMapper;
using JobSearch.Application.DTOs.BlogPage.Blog;
using JobSearch.Application.Interfaces.Repositories;
using A = JobSearch.Application.Interfaces.Repositories.BlogPage;
using JobSearch.Application.Interfaces.Services.BlogPage;
using JobSearch.Application.Queries;
using JobSearch.Application.Utilities.Enums;
using JobSearch.Domain.Entities.BlogPage;
using JobSearch.Persistence.Utilities.Enums;
using JobSearch.Persistence.Utilities.Extensions;
using Microsoft.AspNetCore.Hosting;
using System.Linq;
using System.Linq.Expressions;
using System.Net.NetworkInformation;
using JobSearch.Application.Interfaces.Services;
using JobSearch.Application.DTOs.Files;
using Microsoft.AspNetCore.Identity;
using Microsoft.Extensions.Options;
using JobSearch.Infrastructure.Options;


namespace JobSearch.Persistence.Implementations.Services.BlogPage
{
    internal class BlogService : IBlogService
    {
        private readonly A.IBlogRepository _repository;
        private readonly A.ICategoryRepository _categoryRepository;
        private readonly A.ITagRepository _tagRepository;
        private readonly IMapper _mapper;
        private readonly IEmployerRepository _employerRepository;
        private readonly ICloudinaryFileService _fileService;
        private readonly IAzureFileService _azureFileService;
        private readonly string _containerName;

        public BlogService(
            A.IBlogRepository repository,
            A.ICategoryRepository categoryRepository,
            A.ITagRepository tagRepository,
            IMapper mapper,
            IEmployerRepository employerRepository,
            ICloudinaryFileService fileService,
            IAzureFileService azureFileService,
            IOptions<AzureBlobContainer> options)
        {
            _repository = repository;
            _categoryRepository = categoryRepository;
            _tagRepository = tagRepository;
            _mapper = mapper;
            _employerRepository = employerRepository;
            _fileService = fileService;
            _azureFileService = azureFileService;
            _containerName = options.Value.Videos;
        }
        public async Task<GetBlogsResponseDto> GetAllAsync(BlogQuery query)
        {
            var filters = new List<Expression<Func<Blog, bool>>>();

            if (query.Keyword is not null)
            {
                filters.Add(b => b.MainContent.Contains(query.Keyword) ||
                b.Name.Contains(query.Keyword));
            }
            if (query.CategoryId is not null)
            {
                filters.Add(b => b.CategoryId == query.CategoryId);
            }
            if (query.TagIds is not null)
            {
                filters.Add(b =>
                    b.BlogTags.Any(bt => query.TagIds.Contains(bt.TagId))
                );
            }
            if (query.EmployerId is not null)
            {
                filters.Add(b => b.EmployerUserId == query.EmployerId);
            }

            Expression<Func<Blog, object>> sort = b => b.CreatedAt;
            bool isDesc = true;
            switch (query.Sort)
            {
                case BlogSort.Newest:
                    sort = b => b.CreatedAt;
                    isDesc = true;  // yeni əvvəl (descending)
                    break;
                case BlogSort.Oldest:
                    sort = b => b.CreatedAt;
                    isDesc = false; // köhnə əvvəl (ascending)
                    break;
            }


            IReadOnlyList<Blog> blogs = await _repository.GetAllAsync(
                includes: [nameof(Blog.Category), nameof(Blog.BlogImages), "EmployerUser.AppUser"],
                filters: filters,
                sort: sort,
                isDesc: isDesc,
                page: query.page,
                take: query.take
                );

            int totalCount = await _repository.GetCountAsync(filters);

            return new GetBlogsResponseDto(
                Items: _mapper.Map<IReadOnlyList<GetBlogItemDto>>(blogs),
                TotalCount: totalCount
            );
        }
        public async Task<GetBlogDto> GetByIdAsync(long id)
        {
            Blog blog = await _repository.GetByIdAsync(id, includes: [nameof(Blog.BlogImages), nameof(Blog.Category), "BlogTags.Tag", "EmployerUser.AppUser"]);
            if (blog is null)
                throw new Exception("Entity not found");

            return _mapper.Map<GetBlogDto>(blog);
        }
        public async Task CreateAsync(PostBlogDto blogDto)
        {
            if (!blogDto.MainPhoto.FileValidateType("image/"))
                throw new Exception("File is invalid");

            if (!blogDto.MainPhoto.FileValidateSize(3, FileSize.MB))
                throw new Exception("File size is invalid");

            if (blogDto.Video is not null)
            {
                if (!blogDto.Video.FileValidateType("video/"))
                    throw new Exception("File type is invalid");

                if (!blogDto.Video.FileValidateSize(100, FileSize.MB))
                    throw new Exception("File size is invalid");
            }

            if (blogDto.Additional is not null)
            {
                for (int i = 0; i < blogDto.Additional.Count; i++)
                {
                    if (!blogDto.Additional[i].FileValidateType("image/"))
                        throw new Exception("File is invalid");

                    if (!blogDto.Additional[i].FileValidateSize(3, FileSize.MB))
                        throw new Exception("File is invalid");
                }
            }

            bool resultCategory = await _categoryRepository.AnyAsync(c => c.Id == blogDto.Category);
            if (!resultCategory) throw new Exception("This Blog Category does not exists");

            var tags = await _tagRepository.GetAllAsync([t => blogDto.GetTags.Contains(t.Id)]);
            if (tags.Count != blogDto.GetTags.Count) throw new Exception("Tags does not exists");

            if (!await _employerRepository.AnyAsync(e => e.Id == blogDto.EmployerUserId))
                throw new Exception("This employer not found");

            var uploadImage = await _fileService.AddImageAsync(blogDto.MainPhoto);
            Blog blog = new()
            {
                Name = blogDto.Name,
                MainContent = blogDto.MainContent,
                Link = blogDto.Link ?? string.Empty,
                CategoryId = blogDto.Category,
                EmployerUserId = blogDto.EmployerUserId,
                BlogTags = blogDto.GetTags.Select(gt => new BlogTag
                {
                    TagId = gt
                }).ToList(),
                BlogImages = new List<BlogImage>
                {
                    new BlogImage
                    {
                        SecureUrl = uploadImage.SecureUrl,
                        ImageName=uploadImage.FileName,
                        PublicId = uploadImage.PublicId,
                        IsPrimary = true
                    }
                }

            };
            if (blogDto.Additional is not null)
            {
                foreach (var item in blogDto.Additional)
                {
                    var Image = await _fileService.AddImageAsync(item);

                    blog.BlogImages.Add(new BlogImage
                    {
                        SecureUrl = Image.SecureUrl,
                        IsPrimary = false,
                        ImageName = Image.FileName,
                        PublicId = Image.PublicId
                    });
                }
            }
            if (blogDto.Video is not null)
            {
                var uploadVideo = await _azureFileService.AddFileAsync(blogDto.Video, _containerName);

                blog.VideoName = uploadVideo.FileName;
                blog.VideoUrl = uploadVideo.Url;
            }

            _repository.Create(blog);
            await _repository.SaveChangesAsync();
        }

        public async Task UpdateAsync(long id, PutBlogDto blogDto)
        {
            if (blogDto.MainPhoto is not null)
            {
                if (!blogDto.MainPhoto.FileValidateType("image"))
                    throw new Exception("File type is invalid");

                if (!blogDto.MainPhoto.FileValidateSize(3, FileSize.MB))
                    throw new Exception("File size is invalid");
            }

            if (blogDto.Video is not null)
            {
                if (!blogDto.Video.FileValidateType("video/"))
                    throw new Exception("File type is invalid");

                if (!blogDto.Video.FileValidateSize(100, FileSize.MB))
                    throw new Exception("File size is invalid");
            }

            if (blogDto.Additional is not null)
            {
                for (int i = 0; i < blogDto.Additional.Count; i++)
                {
                    if (!blogDto.Additional[i].FileValidateType("image"))
                        throw new Exception($"File {blogDto.Additional[i]} is invalid");

                    if (!blogDto.Additional[i].FileValidateSize(3, FileSize.MB))
                        throw new Exception($"File {blogDto.Additional[i]} is invalid");
                }
            }


            Blog blog = await _repository.GetByIdAsync(id, includes: [nameof(Blog.BlogImages), nameof(Blog.BlogTags)]);
            if (blog is null) throw new Exception("Entity not found");

            bool resultCategory = await _categoryRepository.AnyAsync(c => c.Id == blogDto.CategoryId);
            if (!resultCategory) throw new Exception("Category not found");

            var tags = await _tagRepository.GetAllAsync([t => blogDto.TagIds.Contains(t.Id)]);
            if (tags.Count != blogDto.TagIds.Count) throw new Exception("This Tag does not exists");

            if (!await _employerRepository.AnyAsync(e => e.Id == blogDto.EmployerUserId))
                throw new Exception("This employer not found");


            if (blogDto.MainPhoto is not null)
            {
                BlogImage? bImage = blog.BlogImages.FirstOrDefault(bi => bi.IsPrimary == true);
                if (bImage is not null)
                {
                    await _fileService.DeleteImageAsync(bImage.PublicId);
                    blog.BlogImages.Remove(bImage);
                }

                var uploadImage = await _fileService.AddImageAsync(blogDto.MainPhoto);
                blog.BlogImages.Add(new BlogImage
                {
                    PublicId = uploadImage.PublicId,
                    IsPrimary = true,
                    ImageName = uploadImage.FileName,
                    SecureUrl = uploadImage.SecureUrl,
                });
            }

            if (blogDto.Video is not null)
            {
                var uploadVideo = await _azureFileService.AddFileAsync(blogDto.Video, _containerName);

                if (blog.VideoName is not null && !string.IsNullOrEmpty(blog.VideoName))
                    await _azureFileService.DeleteFileAsync(blog.VideoName, _containerName);

                blog.VideoName = uploadVideo.FileName;
                blog.VideoUrl = uploadVideo.Url;
            }

            if (blogDto.RemoveImageNames is not null && blogDto.RemoveImageNames.Count > 0)
            {
                var toRemove = blog.BlogImages.Where(bi => !bi.IsPrimary && blogDto.RemoveImageNames.Contains(bi.ImageName)).ToList();
                foreach (var bImage in toRemove)
                {
                    await _fileService.DeleteImageAsync(bImage.PublicId);
                    blog.BlogImages.Remove(bImage);
                }
            }

            if (blogDto.RemoveVideoName is not null)
            {
                if (blogDto.RemoveVideoName == blog.VideoName)
                {
                    await _azureFileService.DeleteFileAsync(blogDto.RemoveVideoName, _containerName);

                    blog.VideoName = null;
                    blog.VideoUrl = null;
                }
            }

            if (blogDto.Additional is not null && blogDto.Additional.Count > 0)
            {
                foreach (var addImage in blogDto.Additional)
                {
                    var uploadImage = await _fileService.AddImageAsync(addImage);
                    blog.BlogImages.Add(
                        new BlogImage
                        {
                            SecureUrl = uploadImage.SecureUrl,
                            PublicId = uploadImage.PublicId,
                            ImageName = uploadImage.FileName,
                            IsPrimary = false
                        }
                    );
                }
            }
            _repository.Update(_mapper.Map(blogDto, blog));
            await _repository.SaveChangesAsync();
        }
        public async Task DeleteAsync(long id)
        {
            Blog blog = await _repository.GetByIdAsync(id, includes: nameof(Blog.BlogImages));
            if (blog is null) throw new Exception("Entity not found");

            foreach (BlogImage bImage in blog.BlogImages)
            {
                await _fileService.DeleteImageAsync(bImage.PublicId);
            }

            if (blog.VideoName is not null && !string.IsNullOrEmpty(blog.VideoName))
                await _azureFileService.DeleteFileAsync(blog.VideoName, _containerName);

            _repository.Delete(blog);
            await _repository.SaveChangesAsync();
        }
    }
}
