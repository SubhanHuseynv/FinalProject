using JobSearch.Domain.Entities;
using System.Linq.Expressions;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.Interfaces.Repositories
{
    public interface IEmployerCandidateRepository
    {
        Task<IReadOnlyList<EmployerCandidate>> GetAllAsync(
            List<Expression<Func<EmployerCandidate, bool>>>? filters = null,
            params string[] includes
        );
        Task<bool> AnyAsync(Expression<Func<EmployerCandidate, bool>> func);
        void Create(EmployerCandidate entity);
        void Delete(EmployerCandidate entity);
        Task SaveChangesAsync();
    }
}
