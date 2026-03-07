using JobSearch.Application.DTOs.Job;
using JobSearch.Application.Queries;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.Interfaces.Services
{
    public interface IJobService
    {
        Task<GetJobsResponseDto> GetAllAsync(JobQuery query);
        Task<GetJobDto> GetByIdAsync(long id);
        Task CreateAsync(PostJobDto jobDto);
        Task UpdateAsync(long id, PutJobDto jobDto);
        Task DeleteAsync(long id);
    }
}
