using AutoMapper;
using JobSearch.Application.DTOs.CV;
using JobSearch.Application.Interfaces.Repositories;
using JobSearch.Application.Interfaces.Services;
using JobSearch.Application.Queries;
using JobSearch.Domain.Entities.Resume;
using JobSearch.Persistence.Utilities.Enums;
using JobSearch.Persistence.Utilities.Extensions;
using Microsoft.AspNetCore.Hosting;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using static Microsoft.EntityFrameworkCore.DbLoggerCategory;

namespace JobSearch.Persistence.Implementations.Services
{
    internal class CVService:ICVService
    {
        private readonly ICVRepository _repository;
        private readonly IMapper _mapper;
        private readonly IWebHostEnvironment _env;
        private readonly IResumeRepository _resumeRepository;

        public CVService(
            ICVRepository repository,
            IMapper mapper,
            IWebHostEnvironment env,
            IResumeRepository resumeRepository)
        {
           _repository = repository;
            _mapper = mapper;
            _env = env;
            _resumeRepository = resumeRepository;
        }
        public async Task<IReadOnlyList<GetCVItemDto>> GetAllAsync()
        {
            IReadOnlyList<CV> cVs = await _repository.GetAllAsync();
            return _mapper.Map<IReadOnlyList<GetCVItemDto>>(cVs);
        }
        public async Task<GetCVDto> GetByIdAsync(long id)
        {
            CV cV = await _repository.GetByIdAsync(id);
            if (cV is null)
                throw new Exception("CV not found");
            return _mapper.Map<GetCVDto>(cV);
        }
        public async Task CreateAsync(PostCVDto cVDto)
        {
            if (!cVDto.CVs.FileValidateType("pdf"))
                throw new Exception("File type is invalid");
            if (!cVDto.CVs.FileValidateSize(3, FileSize.MB))
                throw new Exception("File size is invalid");

            if (! await _resumeRepository.AnyAsync(c => c.Id == cVDto.ResumeId))
                throw new Exception("Resume not found");


            IReadOnlyList<CV> cvTables = await _repository.GetAllAsync(filters: [c => c.ResumeId == cVDto.ResumeId]);

            CV cv = new()
            {
                CVs = await cVDto.CVs.CreateFileAsync(_env.WebRootPath, "assets", "cvs"),
                ResumeId = cVDto.ResumeId
            }; 

            if(cvTables is null || cvTables.Count == 0)
            {
                cv.IsPrimary = true;
            }
            else
            {
                cv.IsPrimary = false;
            }
            _repository.Create(cv);
            await _repository.SaveChangesAsync();
        }

        public async Task UpdateAsync(long id,PutCVDto cVDto)
        {
            if(cVDto.CVs is not null)
            {
                if (!cVDto.CVs.FileValidateType("pdf"))
                    throw new Exception("File type is invalid");
                if (!cVDto.CVs.FileValidateSize(3, FileSize.MB))
                    throw new Exception("File size is invalid");
            }

            CV existed =await _repository.GetByIdAsync(id);
            if (existed is null)
                throw new Exception("Cv not found");

            var sameResumeCvs = (await _repository.GetAllAsync(filters: [c => c.ResumeId == existed.ResumeId])).ToList();

            if (cVDto.IsPrimary == true)
            {
                // Ensure there is only one primary CV per resume.
                foreach (var cv in sameResumeCvs.Where(c => c.Id != id && c.IsPrimary))
                {
                    cv.IsPrimary = false;
                    _repository.Update(cv);
                }
            }
            else
            {
                // Prevent a resume from having zero primary CVs.
                if (!sameResumeCvs.Any(c => c.Id != id && c.IsPrimary))
                {
                    throw new Exception("Primary cv must not be empty");
                }
            }
            existed.IsPrimary = cVDto.IsPrimary;
            
            if(cVDto.CVs is not null)
            {
                existed.CVs.DeleteFile(_env.WebRootPath, "assets", "cvs");
              existed.CVs = await cVDto.CVs.CreateFileAsync(_env.WebRootPath, "assets", "cvs");
            }
            _repository.Update(existed);
            await _repository.SaveChangesAsync();
        }
        public async Task DeleteAsync(long id)
        {
            CV existed=await _repository.GetByIdAsync(id);
            if (existed is null)
                throw new Exception("CV not found");

            _repository.Delete(existed);
            existed.CVs.DeleteFile(_env.WebRootPath, "assets", "cvs");
            

            IEnumerable<CV> dbCV=await _repository.GetAllAsync(filters: [c=>c.ResumeId==existed.ResumeId,c=>c.Id !=id]);
            if (existed.IsPrimary == true && dbCV.Count() > 0 )
            {
                var firstCV = dbCV.OrderByDescending(c => c.CreatedAt).FirstOrDefault();
                    firstCV.IsPrimary = true;
                _repository.Update(firstCV);
            }


            
            await _repository.SaveChangesAsync();
        }

    }
}
