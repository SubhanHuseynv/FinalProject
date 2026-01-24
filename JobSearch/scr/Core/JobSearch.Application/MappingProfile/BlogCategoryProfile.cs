using AutoMapper;
using JobSearch.Application.DTOs.BlogPage;
using JobSearch.Application.DTOs.BlogPage.Category;
using JobSearch.Domain.Entities.BlogPage;


namespace JobSearch.Application.MappingProfile
{
    internal class BlogCategoryProfile:Profile
    {
        public BlogCategoryProfile()
        {
            CreateMap<Category, GetCategoryItemDto>()
                .ForCtorParam(nameof(GetCategoryItemDto.BlogCount),opt=>opt.MapFrom(c=>c.Blogs.Count));
            CreateMap<Category, GetCategoryDto>()
                .ForCtorParam(nameof(GetCategoryDto.getBlogs),opt=>opt.MapFrom(c=>c.Blogs));

            CreateMap<PostCategoryDto, Category>();
            CreateMap<PutCategoryDto, Category>();


            CreateMap<Blog, GetBlogInCategoryDto>();
        }
    }
}
