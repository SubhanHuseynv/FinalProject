using JobSearch.Application.DTOs;
using JobSearch.Application.Interfaces.Repositories;
using JobSearch.Domain.Entities;
using JobSearch.Persistence.Contexts;
using Microsoft.EntityFrameworkCore;

namespace JobSearch.Persistence.Implementations.Repository
{
    internal class JobRepository: Repository<Job>, IJobRepository
    {
        public JobRepository(AppDbContext context):base(context)
        {
        }
    }
}
