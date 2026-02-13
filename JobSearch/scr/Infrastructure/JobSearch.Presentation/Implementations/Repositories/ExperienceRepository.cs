using JobSearch.Application.Interfaces.Repositories;
using JobSearch.Domain.Entities.Resume;
using JobSearch.Persistence.Contexts;
using JobSearch.Persistence.Implementations.Repository;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Persistence.Implementations.Repositories
{
    internal class ExperienceRepository:Repository<Experience>,IExperienceRepository
    {
        public ExperienceRepository(AppDbContext context):base(context)
        {
        }
    }
}
