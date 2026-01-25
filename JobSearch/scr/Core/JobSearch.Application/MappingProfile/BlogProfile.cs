using AutoMapper;
using JobSearch.Application.DTOs.BlogPage.Blog;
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
            CreateMap<Blog, GetBlogItemDto>()
                .ForCtorParam(nameof(GetBlogItemDto.Image), opt => opt
                .MapFrom(b => b.BlogImages
                .Where(bi => bi.IsPrimary == true)
                .Select(bi => bi.ImageName).FirstOrDefault()
                ))
                .ForCtorParam(nameof(GetBlogItemDto.GetCategory), opt => opt.MapFrom(b => b.Category));


            CreateMap<Blog, GetBlogDto>()
                .ForCtorParam(nameof(GetBlogDto.Images), opt => opt.MapFrom(b => b.BlogImages
                .Select(bi=>bi.ImageName)))
                .ForCtorParam(nameof(GetBlogDto.GetShares), opt => opt.MapFrom(b => b.BlogShares))
                .ForCtorParam(nameof(GetBlogDto.GetTags), opt => opt.MapFrom(b => b.BlogTags
                .Select(bt => bt.Tag)));

            CreateMap<PostBlogDto, Blog>()
                .ForMember(nameof(Blog.BlogShares), opt => opt.MapFrom(p => p.Shares));
                




            CreateMap<Blog, GetBlogInCategoryDto>();
            CreateMap<BlogShare,GetSharesInBlog>()
                .ForCtorParam(nameof(GetSharesInBlog.ImageName),opt=>opt.MapFrom(bs=>bs.BlogImage.ImageName));
        }
    }
}
