using JobSearch.Application.DTOs.Job;
using JobSearch.Application.Interfaces.Repositories;
using JobSearch.Application.Interfaces.Services;
using JobSearch.Domain.Entities;
using JobSearch.Domain.Enums;
using JobSearch.Persistence.Implementations.Repository;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using static System.Runtime.InteropServices.JavaScript.JSType;

namespace JobSearch.Persistence.Implementations.Services
{
    internal class JobService:IJobService
    {
        private readonly IJobRepository _repository;

        public JobService(IJobRepository repository)
        {
            _repository = repository;
        }
        public async Task<IReadOnlyList<GetJobItemDto>> GetAllAsync()
        {
            IReadOnlyList<Job> jobs=await _repository.GetAllAsync();
            IReadOnlyList<GetJobItemDto> jobItemDtos = jobs.Select(j => new GetJobItemDto(
                Id: j.Id,
                Name: j.Name,
                MinSalary: j.MinSalary,
                MaxSalary: j.MaxSalary,
                Expertise: j.Expertise.ToString(),
                Range: j.Range.ToString(),
                CategoryName: j.Category.Name
                )).ToList();
//enumlari biz int olaraq geri qaytardiq.
//eslinde men onu niye gore id kimi verim mence string kimi olsa daha yaxsi olmazmi??


            return jobItemDtos;
        }

        public async Task<GetJobDto> GetByIdAsync(long id)
        {
            Job job = await _repository.GetByIdAsync(id);
            if(job is null)
            {
                throw new Exception("This entity does not exists");
            }
            GetJobDto jobDto= new(
                job.Id,
                job.Name,
                job.Description,
                job.Range.ToString(),
                job.MinSalary,
                job.MaxSalary,
                job.Expertise.ToString(),
                job.Type.ToString(),
                job.Experience,
                job.CreatedAt
                );

            return jobDto;
        }
        //Mence biz enumlari hamisin verib ve onlari secim olaraq gostere bilerik, bunun ucun de post emeliyyati lazimdir.
        //Belke onu 
    }
}

