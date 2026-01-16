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
    internal class SkillRepository:Repository<Skill> ,ISkillRepository
    {
        public SkillRepository(AppDbContext context):base(context)       {  }
    }
}
