using AutoMapper;
using JobSearch.Application.DTOs.Category;
using JobSearch.Application.DTOs.Job;
using JobSearch.Domain.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.MappingProfile
{
    internal class CategoryProfile:Profile
    {
        public CategoryProfile()
        {
            CreateMap<Category, GetCategoryItemDto>()
                .ForCtorParam(nameof(GetCategoryItemDto.JobCount), opt => opt.MapFrom(c => c.Jobs.Count));
            CreateMap<Category, GetCategoryDto>()
                .ForCtorParam(nameof(GetCategoryDto.GetJobs), opt => opt.MapFrom(c => c.Jobs));
            CreateMap<PostCategoryDto, Category>();
            CreateMap<PutCategoryDto, Category>()
                .ForMember(nameof(Category.Image),opt=>opt.Ignore())
                .ForMember(nameof(Category.SecureUrl), opt => opt.Ignore())
                .ForMember(nameof(Category.PublicId), opt => opt.Ignore());
        }
    }
}
