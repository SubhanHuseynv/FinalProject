using AutoMapper;
using JobSearch.Application.DTOs.CV;
using JobSearch.Domain.Entities.Resume;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.MappingProfile
{
    internal class CVProfile:Profile
    {
        public CVProfile()
        {
            CreateMap<CV, GetCVItemDto>();
            CreateMap<CV,GetCVDto>();






            CreateMap<CV, GetCvInResumeDto>();
        }
    }
}
