using AutoMapper;
using JobSearch.Application.DTOs.Employer;
using JobSearch.Application.DTOs.Job;
using JobSearch.Application.Interfaces.Repositories;
using JobSearch.Application.Interfaces.Services;
using JobSearch.Application.Queries;
using JobSearch.Application.Utilities.Enums;
using JobSearch.Domain.Entities;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc.RazorPages;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Linq.Expressions;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Persistence.Implementations.Services
{
    internal class EmployerService : IEmployerService
    {
        private readonly IEmployerRepository _repository;
        private readonly IMapper _mapper;

        public EmployerService(IEmployerRepository repository,
            IMapper mapper)
        {
            _repository = repository;
            _mapper = mapper;
        }

        public async Task<GetEmployersResponseDto> GetAllAsync(EmployerQuery query)
        {
            var filters = new List<Expression<Func<EmployerUser, bool>>>();
            if (query.Keyword is not null)
            {
                filters.Add(e => e.AppUser.Name.Contains(query.Keyword));
            }

            if (query.CityId > 0)
            {
                filters.Add(e => e.CityId == query.CityId);
            }

            if (query.CountryId > 0)
            {
                filters.Add(e => e.City.CountryId == query.CountryId);
            }

            if (query.JobCategoryId > 0)
            {
                filters.Add(e => e.Jobs.Any(j => j.CategoryId == query.JobCategoryId));
            }

            Expression<Func<EmployerUser, object>> sort = c => c.CreatedAt;
            bool isDesc = true;

            switch (query.sort)
            {
                case EmployerSort.JobCount:
                    sort = c => c.Jobs.Count();
                    isDesc = true;
                    break;
                default:
                    sort = c => c.CreatedAt;
                    isDesc = true;
                    break;

            }




            IReadOnlyList<EmployerUser> users = await _repository.GetAllAsync(
                page: query.page,
                take: query.take,
                sort: sort,
                isDesc: isDesc,
                filters:filters,
                includes: [
                "City.Country",
                nameof(EmployerUser.Jobs),
                nameof(EmployerUser.AppUser)
                ]
                );
            int totalCount = await _repository.GetCountAsync(filters);
            return new GetEmployersResponseDto(
                _mapper.Map<IReadOnlyList<GetEmployerItemDto>>(users),
                totalCount);
        }

        public async Task<GetEmployerDto> GetByIdAsync(long id)
        {
            EmployerUser user = await _repository.GetByIdAsync(id, includes: [
                nameof(EmployerUser.Jobs), "Jobs.Category",nameof(EmployerUser.AppUser),"City.Country"
                ]);
            if (user is null)
                throw new Exception("User not found");

            return _mapper.Map<GetEmployerDto>(user);
        }
    }
}
