using System;
using System.Collections.Generic;
using System.Linq;
using System.Linq.Expressions;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.Interfaces.Repositories
{
    public interface IRepository<T>
    {
        Task<IReadOnlyList<T>> GetAllAsync(
            List<Expression<Func<T, bool>>>? filters = null,
            Expression<Func<T, object>>? sort = null,
            int page = 1,
            int take = 18,
            bool isDesc = false,
            params string[] includes
            );
        Task<int> GetCountAsync(List<Expression<Func<T, bool>>>? filters = null);
        Task<T> GetByIdAsync(long id, params string[] includes);
        void Create(T entity);
        void Update(T entity);
        void Delete(T entity);
        void DeleteRange(IEnumerable<T> entities);
        Task SaveChangesAsync();
        Task<bool> AnyAsync(Expression<Func<T, bool>> func);


    }
}

