using AutoMapper;
using JobSearch.Application.DTOs.BlogPage.Tag;
using JobSearch.Domain.Entities.BlogPage;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.MappingProfile
{
    internal class BlogTagProfile:Profile
    {
        public BlogTagProfile()
        {
            CreateMap<Tag, GetTagDto>();
            CreateMap<Tag, GetTagItemDto>();

            CreateMap<PostTagDto, Tag>();
            CreateMap<PutTagDto, Tag>();

            CreateMap<Tag, GetTagInBlog>();
        }
    }
}
