using JobSearch.Domain.Entities;
using System.Linq.Expressions;

namespace JobSearch.Application.Interfaces.Repositories
{
    public interface ICandidateJobRepository
    {
        Task<IReadOnlyList<CandidateJob>> GetAllAsync(
            List<Expression<Func<CandidateJob, bool>>>? filters = null,
            params string[] includes
        );
        Task<bool> AnyAsync(Expression<Func<CandidateJob, bool>> func);
        void Create(CandidateJob entity);
        void Delete(CandidateJob entity);
        Task SaveChangesAsync();
    }
}
