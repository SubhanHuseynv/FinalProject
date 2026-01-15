using JobSearch.Application.DTOs;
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

namespace JobSearch.Persistence.Implementations.Services
{
    internal class ProductService:IProductService
    {
        private readonly IProductRepository _repository;

        public ProductService(IProductRepository repository)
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
                Expertise: (int)j.Expertise,
                Range: (int)j.Range,
                CategoryName: j.Category.Name
                )).ToList();
//enumlari biz int olaraq geri qaytardiq.


            return jobItemDtos;
        }
        //Mence biz enumlari hamisin verib ve onlari secim olaraq gostere bilerik, bunun ucun de post emeliyyati lazimdir.
        //Belke onu 
    }
}

