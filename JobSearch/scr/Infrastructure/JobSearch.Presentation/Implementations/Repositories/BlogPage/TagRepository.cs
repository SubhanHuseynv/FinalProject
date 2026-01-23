using JobSearch.Application.Interfaces.Repositories;
using JobSearch.Application.Interfaces.Repositories.BlogPage;
using JobSearch.Domain.Entities.BlogPage;
using JobSearch.Persistence.Contexts;
using JobSearch.Persistence.Implementations.Repository;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Persistence.Implementations.Repositories.BlogPage
{
    internal class TagRepository:Repository<Tag>, ITagRepository
    {
        public TagRepository(AppDbContext context):base(context)
        {
            
        }
    }
}
