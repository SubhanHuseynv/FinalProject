using JobSearch.Application.Interfaces.Repositories;
using JobSearch.Domain.Entities;
using JobSearch.Persistence.Contexts;
using Microsoft.EntityFrameworkCore;
using System.Linq.Expressions;

namespace JobSearch.Persistence.Implementations.Repositories
{
    internal class CandidateSavedJobRepository : ICandidateSavedJobRepository
    {
        private readonly AppDbContext _context;

        public CandidateSavedJobRepository(AppDbContext context)
        {
            _context = context;
        }

        public async Task<IReadOnlyList<CandidateSavedJob>> GetAllAsync(
            List<Expression<Func<CandidateSavedJob, bool>>>? filters = null,
            params string[] includes
        )
        {
            IQueryable<CandidateSavedJob> query = _context.CandidateSavedJobs.AsNoTracking();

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

        public Task<bool> AnyAsync(Expression<Func<CandidateSavedJob, bool>> func)
        {
            return _context.CandidateSavedJobs.AnyAsync(func);
        }

        public void Create(CandidateSavedJob entity)
        {
            _context.CandidateSavedJobs.Add(entity);
        }

        public void Delete(CandidateSavedJob entity)
        {
            _context.CandidateSavedJobs.Remove(entity);
        }

        public Task SaveChangesAsync()
        {
            return _context.SaveChangesAsync();
        }
    }
}
