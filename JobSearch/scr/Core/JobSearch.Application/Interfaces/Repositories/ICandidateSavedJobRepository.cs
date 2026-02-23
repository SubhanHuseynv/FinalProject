using JobSearch.Domain.Entities;
using System.Linq.Expressions;

namespace JobSearch.Application.Interfaces.Repositories
{
    public interface ICandidateSavedJobRepository
    {
        Task<IReadOnlyList<CandidateSavedJob>> GetAllAsync(
            List<Expression<Func<CandidateSavedJob, bool>>>? filters = null,
            params string[] includes
        );
        Task<bool> AnyAsync(Expression<Func<CandidateSavedJob, bool>> func);
        void Create(CandidateSavedJob entity);
        void Delete(CandidateSavedJob entity);
        Task SaveChangesAsync();
    }
}
