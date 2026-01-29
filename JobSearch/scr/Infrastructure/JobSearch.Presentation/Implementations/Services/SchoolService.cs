using AutoMapper;
using JobSearch.Application.DTOs.School;
using JobSearch.Application.Interfaces.Repositories;
using JobSearch.Application.Interfaces.Services;
using JobSearch.Domain.Entities.Resume;
using JobSearch.Persistence.Utilities.Enums;
using JobSearch.Persistence.Utilities.Extensions;
using Microsoft.AspNetCore.Hosting;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Persistence.Implementations.Services
{
    internal class SchoolService:ISchoolService
    {
        private readonly ISchoolRepository _repository;
        private readonly IMapper _mapper;
        private readonly IWebHostEnvironment _env;

        public SchoolService(ISchoolRepository repository,
            IMapper mapper,
            IWebHostEnvironment env)
        {
            _repository = repository;
            _mapper = mapper;
            _env = env;
        }
        public async Task<IReadOnlyList<GetSchoolItemDto>> GetAllAsync(int page,int take)
        {
            IReadOnlyList<School> schools=await _repository.GetAllAsync(page:page,take:take);
            return _mapper.Map<IReadOnlyList<GetSchoolItemDto>>(schools);
        }
        public async Task<GetSchoolDto> GetByIdAsync(long id)
        {
            School school = await _repository.GetByIdAsync(id);
            if (school is null)
                throw new Exception("This entity not found");
            return _mapper.Map<GetSchoolDto>(school);
        }
        public async Task CreateAsync(PostSchoolDto schoolDto)
        {
            if (!schoolDto.ImageFile.FileValidateType("image/"))
            {
                throw new Exception("This file type is not correct");
            }
            if (!schoolDto.ImageFile.FileValidateSize(3, FileSize.MB))
            {
                throw new Exception("This file size is not correct");
            }

            bool result = await _repository.AnyAsync(s=>s.Name==schoolDto.Name);
            if (result)
                throw new Exception("This name already exists");
            School school = new()
            {
                Image =await schoolDto.ImageFile.CreateFileAsync(_env.WebRootPath, "assets", "images", "school")
            };
            _mapper.Map(schoolDto, school);
            _repository.Create(school);
            await _repository.SaveChangesAsync();
        }
        public async Task UpdateAsync(long id,PutSchoolDto schoolDto)
        {
            if(schoolDto.ImageFile is not null)
            {
                if (!schoolDto.ImageFile.FileValidateType("image/"))
                {
                    throw new Exception("This file type is not correct");
                }
                if (!schoolDto.ImageFile.FileValidateSize(3, FileSize.MB))
                {
                    throw new Exception("This file size is not correct");
                }
            }
            bool result =await _repository.AnyAsync(s=>s.Name== schoolDto.Name && s.Id != id);
            if (result)
            {
                throw new Exception("This name already exists");
            }

            School school=await _repository.GetByIdAsync(id);
            if (school is null)
                throw new Exception("This entity not found");

            if(schoolDto.ImageFile is not null)
            {
                school.Image.DeleteFile(_env.WebRootPath, "assets", "images", "school");
                school.Image = await schoolDto.ImageFile.CreateFileAsync(_env.WebRootPath, "assets", "images", "school");
            }

            _mapper.Map(schoolDto, school);
            _repository.Update(school);

            await _repository.SaveChangesAsync();
        }
        public async Task DeleteAsync(long id)
        {
            School school= await _repository.GetByIdAsync(id);
            if (school is null) throw new Exception("This entity not found");

            school.Image.DeleteFile(_env.WebRootPath, "assets", "images", "school");
            _repository.Delete(school);
            await _repository.SaveChangesAsync();
        }
    }
}
