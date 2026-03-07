using JobSearch.Application.Interfaces.Repositories;
using JobSearch.Domain.Entities;
using JobSearch.Persistence.Contexts;
using JobSearch.Persistence.Implementations.Repository;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Persistence.Implementations.Repositories
{
    internal class CityRepository:Repository<City>,ICityRepository
    {
        public CityRepository(AppDbContext context):base(context)
        {
        }
    }
}
