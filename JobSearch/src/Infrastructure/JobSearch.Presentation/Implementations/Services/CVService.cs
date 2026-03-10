using AutoMapper;
using JobSearch.Application.DTOs.CV;
using JobSearch.Application.Interfaces.Repositories;
using JobSearch.Application.Interfaces.Services;
using JobSearch.Application.Queries;
using JobSearch.Domain.Entities.Resume;
using JobSearch.Infrastructure.Options;
using JobSearch.Persistence.Utilities.Enums;
using JobSearch.Persistence.Utilities.Extensions;
using Microsoft.Extensions.Options;

namespace JobSearch.Persistence.Implementations.Services
{
    internal class CVService : ICVService
    {
        private readonly ICVRepository _repository;
        private readonly IMapper _mapper;
        private readonly IAzureFileService _fileService;
        private readonly IResumeRepository _resumeRepository;
        private string _containerName;

        public CVService(
            ICVRepository repository,
            IMapper mapper,
            IAzureFileService fileService,
            IResumeRepository resumeRepository,
            IOptions<AzureBlobContainer> options
            )
        {
            _repository = repository;
            _mapper = mapper;
            _fileService = fileService;
            _resumeRepository = resumeRepository;
            _containerName = options.Value.Cvs;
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

            if (!cVDto.CVs.FileValidateSize(10, FileSize.MB))
                throw new Exception("File size is invalid");

            if (!await _resumeRepository.AnyAsync(c => c.Id == cVDto.ResumeId))
                throw new Exception("Resume not found");


            IReadOnlyList<CV> cvTables = await _repository.GetAllAsync(filters: [c => c.ResumeId == cVDto.ResumeId]);

            var uploadCv = await _fileService.AddFileAsync(cVDto.CVs, _containerName);
            CV cv = new()
            {
                BlobName = uploadCv.FileName,
                FileName = cVDto.CVs.FileName,
                Url = uploadCv.Url,
                ResumeId = cVDto.ResumeId
            };

            if (cvTables is null || cvTables.Count == 0) cv.IsPrimary = true;
            else cv.IsPrimary = false;

            _repository.Create(cv);
            await _repository.SaveChangesAsync();
        }

        public async Task UpdateAsync(long id, PutCVDto cVDto)
        {
            if (cVDto.CVs is not null)
            {
                if (!cVDto.CVs.FileValidateType("pdf"))
                    throw new Exception("File type is invalid");

                if (!cVDto.CVs.FileValidateSize(3, FileSize.MB))
                    throw new Exception("File size is invalid");
            }

            CV existed = await _repository.GetByIdAsync(id);
            if (existed is null) throw new Exception("Cv not found");

            var sameResumeCvs = (await _repository.GetAllAsync(filters: [c => c.ResumeId == existed.ResumeId])).ToList();

            if (cVDto.IsPrimary == true)
            {
                foreach (var cv in sameResumeCvs.Where(c => c.Id != id && c.IsPrimary))
                {
                    cv.IsPrimary = false;
                    _repository.Update(cv);
                }
            }
            else
            {
                if (!sameResumeCvs.Any(c => c.Id != id && c.IsPrimary))
                {
                    throw new Exception("Primary cv must not be empty");
                }
            }
            existed.IsPrimary = cVDto.IsPrimary;

            if (cVDto.CVs is not null)
            {
                var uploadCv = await _fileService.AddFileAsync(cVDto.CVs, _containerName);

                await _fileService.DeleteFileAsync(existed.FileName, _containerName);
                existed.BlobName = uploadCv.FileName;
                existed.FileName = cVDto.CVs.FileName;
                existed.Url = uploadCv.Url;
            }
            _repository.Update(existed);
            await _repository.SaveChangesAsync();
        }
        public async Task DeleteAsync(long id)
        {
            CV existed = await _repository.GetByIdAsync(id);
            if (existed is null) throw new Exception("CV not found");

            _repository.Delete(existed);
            if (existed.BlobName is not null && !string.IsNullOrEmpty(existed.BlobName))
                await _fileService.DeleteFileAsync(existed.BlobName, _containerName);
            else
                await _fileService.DeleteFileAsync(existed.FileName, _containerName);

                IEnumerable<CV> dbCV = await _repository.GetAllAsync(filters: [c => c.ResumeId == existed.ResumeId, c => c.Id != id]);
            if (existed.IsPrimary == true && dbCV.Count() > 0)
            {
                var firstCV = dbCV.OrderByDescending(c => c.CreatedAt).FirstOrDefault();
                firstCV.IsPrimary = true;
                _repository.Update(firstCV);
            }



            await _repository.SaveChangesAsync();
        }

    }
}
