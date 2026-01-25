using AutoMapper;
using JobSearch.Application.DTOs.BlogPage.Blog;
using JobSearch.Application.Interfaces.Repositories.BlogPage;
using JobSearch.Application.Interfaces.Services.BlogPage;
using JobSearch.Domain.Entities.BlogPage;


namespace JobSearch.Persistence.Implementations.Services.BlogPage
{
    internal class BlogService:IBlogService
    {
        private readonly IBlogRepository _repository;
        private readonly IMapper _mapper;

        public BlogService(IBlogRepository repository,IMapper mapper)
        {
            _repository = repository;
            _mapper = mapper;
        }
        public async Task<IReadOnlyList<GetBlogItemDto>> GetAllAsync()
        {
            IReadOnlyList<Blog>blogs=await _repository.GetAllAsync(
                includes: [nameof(Blog.Category),nameof(Blog.BlogImages)]);
            return _mapper.Map<IReadOnlyList<GetBlogItemDto>>(blogs);
        }
        public async Task<GetBlogDto> GetByIdAsync(long id)
        {
            Blog blog=await _repository.GetByIdAsync(id, includes: [nameof(Blog.BlogImages),"BlogTags.Tag",nameof(Blog.BlogShares)]);
            if (blog is null)
                throw new Exception("This entity does not exists");

            return _mapper.Map<GetBlogDto>(blog);
        }
        public async Task CreateAsync(PostBlogDto blogDto)
        {
            Blog blog = new()
            {
                BlogImages = new BlogImage
                {
                    BlogId = blogDto.Id,
                    BlogShare = new BlogShare
                    {
                        URL = blogDto.Shares.Select(s => s.URL).FirstOrDefault()
                    }
                }
            };
        }
    }
}
