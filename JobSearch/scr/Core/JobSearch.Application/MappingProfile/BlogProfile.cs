using AutoMapper;
using JobSearch.Application.DTOs.BlogPage.Blog;
using JobSearch.Application.DTOs.BlogPage.Tag;
using JobSearch.Domain.Entities.BlogPage;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.MappingProfile
{
    internal class BlogProfile:Profile
    {
        public BlogProfile()
        {
            CreateMap<Blog, GetBlogInCategoryDto>();

            CreateMap<Blog, GetBlogItemDto>()
                .ForCtorParam(nameof(GetBlogItemDto.Image), opt => opt
                .MapFrom(b => b.BlogImages
                .Where(bi => bi.IsPrimary == true)
                .Select(bi => bi.ImageName).FirstOrDefault()
                ))
                .ForCtorParam(nameof(GetBlogItemDto.CreatedBy), opt => opt.MapFrom(b => b.EmployerUser.AppUser.Name))
                .ForCtorParam(nameof(GetBlogItemDto.GetCategory), opt => opt.MapFrom(b => b.Category));


            CreateMap<Blog, GetBlogDto>()
                .ForCtorParam(nameof(GetBlogDto.MainImage), opt => opt.MapFrom(b => b.BlogImages
                .Where(bi => bi.IsPrimary)
                .Select(bi => bi.ImageName)
                .FirstOrDefault()))
                .ForCtorParam(nameof(GetBlogDto.Images), opt => opt.MapFrom(b => b.BlogImages
                .Where(bi => !bi.IsPrimary)
                .Select(bi => bi.ImageName)))
                .ForCtorParam(nameof(GetBlogDto.GetTags), opt => opt.MapFrom(b => b.BlogTags
                .Select(bt => bt.Tag)))
                .ForCtorParam(nameof(GetBlogDto.CreatedBy),opt=>opt.MapFrom(b=>b.EmployerUser.AppUser.Name))
                .ForCtorParam(nameof(GetBlogDto.GetCategory), opt => opt.MapFrom(b => b.Category));

            CreateMap<PutBlogDto, Blog>()
                .ForMember(nameof(Blog.Link), opt => opt.MapFrom(b => b.Link ?? string.Empty))
                .ForMember(nameof(Blog.BlogTags), opt => opt.MapFrom(pb => pb.TagIds
                .Select(ti => new BlogTag { TagId = ti })))
                .ForMember(nameof(Blog.EmployerUserId),opt=>opt.MapFrom(b=>b.EmployerUserId))
                .ForMember(nameof(Blog.BlogImages), opt => opt.Ignore());
        }
    }
}
