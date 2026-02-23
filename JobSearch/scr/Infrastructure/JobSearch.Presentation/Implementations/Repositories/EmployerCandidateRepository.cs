using JobSearch.Application.Interfaces.Repositories;
using JobSearch.Domain.Entities;
using JobSearch.Persistence.Contexts;
using Microsoft.EntityFrameworkCore;
using System.Linq.Expressions;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Persistence.Implementations.Repositories
{
    internal class EmployerCandidateRepository : IEmployerCandidateRepository
    {
        private readonly AppDbContext _context;

        public EmployerCandidateRepository(AppDbContext context)
        {
            _context = context;
        }

        public async Task<IReadOnlyList<EmployerCandidate>> GetAllAsync(
            List<Expression<Func<EmployerCandidate, bool>>>? filters = null,
            params string[] includes
        )
        {
            IQueryable<EmployerCandidate> query = _context.EmployerCandidates.AsNoTracking();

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

        public Task<bool> AnyAsync(Expression<Func<EmployerCandidate, bool>> func)
        {
            return _context.EmployerCandidates.AnyAsync(func);
        }

        public void Create(EmployerCandidate entity)
        {
            _context.EmployerCandidates.Add(entity);
        }

        public void Delete(EmployerCandidate entity)
        {
            _context.EmployerCandidates.Remove(entity);
        }

        public Task SaveChangesAsync()
        {
            return _context.SaveChangesAsync();
        }
    }
}
