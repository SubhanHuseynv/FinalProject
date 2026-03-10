using AutoMapper;
using JobSearch.Application.DTOs.School;
using JobSearch.Application.Interfaces.Repositories;
using JobSearch.Application.Interfaces.Services;
using JobSearch.Domain.Entities.Resume;
using JobSearch.Persistence.Utilities.Enums;
using JobSearch.Persistence.Utilities.Extensions;
using Microsoft.AspNetCore.Hosting;

namespace JobSearch.Persistence.Implementations.Services
{
    internal class SchoolService:ISchoolService
    {
        private readonly ISchoolRepository _repository;
        private readonly IMapper _mapper;
        private readonly ICloudinaryFileService _fileService;

        public SchoolService(ISchoolRepository repository,
            IMapper mapper,
            ICloudinaryFileService fileService)
        {
            _repository = repository;
            _mapper = mapper;
            _fileService = fileService;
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
            if (result) throw new Exception("This name already exists");

            var uploadImage = await _fileService.AddImageAsync(schoolDto.ImageFile);
            School school = new()
            {
                Image = uploadImage.FileName,
                SecureUrl = uploadImage.SecureUrl,
                PublicId = uploadImage.PublicId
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
            if (result) throw new Exception("This name already exists");

            School school=await _repository.GetByIdAsync(id);
            if (school is null) throw new Exception("This entity not found");

            if(schoolDto.ImageFile is not null)
            {
                var uploadImage = await _fileService.AddImageAsync(schoolDto.ImageFile);

                await _fileService.DeleteImageAsync(school.PublicId);
                school.Image = uploadImage.FileName;
                school.SecureUrl = uploadImage.SecureUrl;
                school.PublicId = uploadImage.PublicId;
            }

            _mapper.Map(schoolDto, school);
            _repository.Update(school);

            await _repository.SaveChangesAsync();
        }
        public async Task DeleteAsync(long id)
        {
            School school= await _repository.GetByIdAsync(id);
            if (school is null) throw new Exception("This entity not found");

            await _fileService.DeleteImageAsync(school.PublicId);
            _repository.Delete(school);
            await _repository.SaveChangesAsync();
        }
    }
}
