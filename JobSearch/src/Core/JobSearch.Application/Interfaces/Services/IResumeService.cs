using JobSearch.Application.DTOs.Resume;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.Interfaces.Services
{
    public interface IResumeService
    {
        Task<GetResumeDto> GetResumeAsync(long id);
        Task UpdateAsync(long id, PutResumeDto resumeDto);
    }
}
