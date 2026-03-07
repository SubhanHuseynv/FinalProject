using AutoMapper;
using JobSearch.Application.DTOs.Skill;
using JobSearch.Application.Interfaces.Repositories;
using JobSearch.Domain.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.Interfaces.Services
{
    public interface ISkillService
    {
        Task<IReadOnlyList<GetSkillItemDto>> GetAllAsync();
        Task<GetSkillDto> GetByIdAsync(long id);
        Task CreateAsync(PostSkillDto skillDto);
        Task UpdateAsync(long Id, PutSkillDto skillDto);
        Task DeleteAsync(long id);

    }
}
