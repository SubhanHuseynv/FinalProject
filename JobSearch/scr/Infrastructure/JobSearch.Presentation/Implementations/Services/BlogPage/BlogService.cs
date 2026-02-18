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


namespace JobSearch.Persistence.Implementations.Services.BlogPage
{
    internal class BlogService : IBlogService
    {
        private readonly A.IBlogRepository _repository;
        private readonly A.ICategoryRepository _categoryRepository;
        private readonly A.ITagRepository _tagRepository;
        private readonly IMapper _mapper;
        private readonly IWebHostEnvironment _webHost;
        private readonly IEmployerRepository _employerRepository;

        public BlogService(
            A.IBlogRepository repository,
            A.ICategoryRepository categoryRepository,
            A.ITagRepository tagRepository,
            IMapper mapper,
            IWebHostEnvironment webHost,
            IEmployerRepository employerRepository)
        {
            _repository = repository;
            _categoryRepository = categoryRepository;
            _tagRepository = tagRepository;
            _mapper = mapper;
            _webHost = webHost;
            _employerRepository = employerRepository;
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

            Expression<Func<Blog, object>> sort = b => b.CreatedAt;
            bool isDesc = false;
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
                sort:sort,
                isDesc:isDesc,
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
                throw new Exception("This entity does not exists");

            return _mapper.Map<GetBlogDto>(blog);
        }
        public async Task CreateAsync(PostBlogDto blogDto)
        {
            if (!blogDto.MainPhoto.FileValidateType("image/"))
            {
                throw new Exception("This file is invalid");
            }
            if (!blogDto.MainPhoto.FileValidateSize(3, FileSize.MB))
            {
                throw new Exception("This file is more bigger");
            }
            if (blogDto.Additional is not null)
            {
                for (int i = 0; i > blogDto.Additional.Count; i++)
                {
                    if (!blogDto.Additional[i].FileValidateType("image/"))
                    {
                        throw new Exception("This file is invalid");
                    }
                    if (!blogDto.Additional[i].FileValidateSize(3, FileSize.MB))
                    {
                        throw new Exception("This file is more bigger");
                    }
                }
            }

            bool resultCategory = await _categoryRepository.AnyAsync(c => c.Id == blogDto.Category);
            if (!resultCategory)
                throw new Exception("This Blog Category does not exists");


            var tags = await _tagRepository.GetAllAsync([t => blogDto.GetTags.Contains(t.Id)]);
            if (tags.Count != blogDto.GetTags.Count)
            {
                throw new Exception("Tags does not exists");
            }

            if (!await _employerRepository.AnyAsync(e => e.Id == blogDto.EmployerUserId))
                throw new Exception("This employer not found");

            Blog blog = new()
            {
                Name = blogDto.Name,
                MainContent = blogDto.MainContent,
                CategoryId = blogDto.Category,
                EmployerUserId=blogDto.EmployerUserId,
                BlogTags = blogDto.GetTags.Select(gt => new BlogTag
                {
                    TagId = gt
                }).ToList(),
                BlogImages = new List<BlogImage>
                {
                    new BlogImage
                    {
                        IsPrimary = true,
                        ImageName=await blogDto.MainPhoto.CreateFileAsync(_webHost.WebRootPath,"assets","images","blog")
                    }
                }

            };
            if (blogDto.Additional is not null)
            {
                foreach (var item in blogDto.Additional)
                {
                    blog.BlogImages.Add(new BlogImage
                    {
                        IsPrimary = false,
                        ImageName = await item.CreateFileAsync(_webHost.WebRootPath, "assets", "images", "blog"),
                    });
                }
            }

            _repository.Create(blog);
            await _repository.SaveChangesAsync();
        }

        public async Task UpdateAsync(long id, PutBlogDto blogDto)
        {
            if (blogDto.MainPhoto is not null)
            {
                if (!blogDto.MainPhoto.FileValidateType("image"))
                {
                    throw new Exception("This File is invalid");
                }
                if (!blogDto.MainPhoto.FileValidateSize(3, FileSize.MB))
                {
                    throw new Exception("This File is invalid");
                }
            }

            if (blogDto.Additional is not null)
            {
                for (int i = 0; i < blogDto.Additional.Count; i++)
                {
                    if (!blogDto.Additional[i].FileValidateType("image"))
                    {
                        throw new Exception($"File {blogDto.Additional[i]} is invalid");
                    }
                    if (!blogDto.Additional[i].FileValidateSize(3, FileSize.MB))
                    {
                        throw new Exception($"File {blogDto.Additional[i]} is invalid");
                    }
                }
            }


            Blog blog = await _repository.GetByIdAsync(id, includes: [nameof(Blog.BlogImages), nameof(Blog.BlogTags)]);
            if (blog is null)
                throw new Exception("This entity not found");

            bool resultCategory = await _categoryRepository.AnyAsync(c => c.Id == blogDto.CategoryId);
            if (!resultCategory)
            {
                throw new Exception("This Category does not exists");
            }

            var tags = await _tagRepository.GetAllAsync([t => blogDto.TagIds.Contains(t.Id)]);
            if (tags.Count != blogDto.TagIds.Count)
            {
                throw new Exception("This Tag does not exists");
            }

            if (!await _employerRepository.AnyAsync(e => e.Id == blogDto.EmployerUserId))
                throw new Exception("This employer not found");


            if (blogDto.MainPhoto is not null)
            {

                BlogImage? bImage = blog.BlogImages.FirstOrDefault(bi => bi.IsPrimary == true);
                if (bImage is not null)
                {
                    bImage.ImageName.DeleteFile(_webHost.WebRootPath, "assets", "images", "blog");
                    blog.BlogImages.Remove(bImage);
                }
                blog.BlogImages.Add(new BlogImage
                {
                    IsPrimary = true,
                    ImageName = await blogDto.MainPhoto.CreateFileAsync(_webHost.WebRootPath, "assets", "images", "blog"),
                });
                await _repository.SaveChangesAsync();
            }

            if (blogDto.Additional is not null)
            {
                ICollection<BlogImage> bImages = blog.BlogImages.Where(bi => bi.IsPrimary == false).ToList();
                if (bImages is not null)
                {
                    foreach (BlogImage bImage in bImages)
                    {
                        bImage.ImageName.DeleteFile(_webHost.WebRootPath, "assets", "images", "blog");
                        blog.BlogImages.Remove(bImage);
                    }
                }
                foreach (var addImage in blogDto.Additional)
                {
                    blog.BlogImages.Add(
                        new BlogImage
                        {
                            IsPrimary = false,
                            ImageName = await addImage.CreateFileAsync(_webHost.WebRootPath, "assets", "images", "blog"),
                        }
                    );
                }
            }
            /*Burda sehven update olaraq istifade etdiyim blog u qaytarmisam lakin onun yerine map olunmus olmalidir
             * birde bizde DeleteFile() methodu await olmamalidir cunki db yada await methodu yoxdur.
            */
            _repository.Update(_mapper.Map(blogDto, blog));
            await _repository.SaveChangesAsync();
        }
        public async Task DeleteAsync(long id)
        {
            Blog blog = await _repository.GetByIdAsync(id, includes: nameof(Blog.BlogImages));
            if (blog is null)
                throw new Exception("This entity not found");

            foreach (BlogImage bImage in blog.BlogImages)
            {
                bImage.ImageName.DeleteFile(_webHost.WebRootPath, "assets", "images", "blog");
                //burdada bizim bimage ni silmeye ehtiyac deyil cunki db onu ozu ayarlayir beleki one to many dir rlts
            }
            _repository.Delete(blog);
            await _repository.SaveChangesAsync();
        }
        //Bezen object referance erroruda verirki buda include olunmayanda bas verir
    }
}
