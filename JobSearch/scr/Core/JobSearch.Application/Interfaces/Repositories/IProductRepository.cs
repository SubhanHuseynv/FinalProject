using JobSearch.Domain.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.Interfaces.Repositories
{
    public interface IProductRepository
    {
          Task<IReadOnlyList<Job>> GetAllAsync();
          Task<Job> GetByIdAsync(int id);
       
    }
}
