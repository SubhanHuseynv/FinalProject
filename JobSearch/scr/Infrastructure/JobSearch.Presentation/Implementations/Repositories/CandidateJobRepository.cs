using JobSearch.Application.Interfaces.Repositories;
using JobSearch.Domain.Entities;
using JobSearch.Persistence.Contexts;
using Microsoft.EntityFrameworkCore;
using System.Linq.Expressions;

namespace JobSearch.Persistence.Implementations.Repositories
{
    internal class CandidateJobRepository : ICandidateJobRepository
    {
        private readonly AppDbContext _context;

        public CandidateJobRepository(AppDbContext context)
        {
            _context = context;
        }

        public async Task<IReadOnlyList<CandidateJob>> GetAllAsync(
            List<Expression<Func<CandidateJob, bool>>>? filters = null,
            params string[] includes
        )
        {
            IQueryable<CandidateJob> query = _context.CandidateJobs.AsNoTracking();

            if (filters is not null && filters.Count > 0)
            {
                foreach (var filter in filters)
                {
                    query = query.Where(filter);
                }
            }

            if (includes is not null && includes.Length > 0)
            {
                foreach (var include in includes)
                {
                    query = query.Include(include);
                }
            }

            return await query.ToListAsync();
        }

        public Task<bool> AnyAsync(Expression<Func<CandidateJob, bool>> func)
        {
            return _context.CandidateJobs.AnyAsync(func);
        }

        public void Create(CandidateJob entity)
        {
            _context.CandidateJobs.Add(entity);
        }

        public void Delete(CandidateJob entity)
        {
            _context.CandidateJobs.Remove(entity);
        }

        public Task SaveChangesAsync()
        {
            return _context.SaveChangesAsync();
        }
    }
}
