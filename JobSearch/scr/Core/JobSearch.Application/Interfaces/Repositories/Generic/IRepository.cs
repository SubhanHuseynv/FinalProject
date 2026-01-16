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
            Expression<Func<T, bool>>? filter=null,
            Expression<Func<T, object>>? sort=null,
             int page=0,
            int take=0,
            bool isDesc=false,
            params string[] includes);
        Task<T> GetByIdAsync(long id, params string[] includes);
        void Create(T entity);
        void Update(T entity);
        void Delete(T entity);
        Task SaveChangesAsync();
        Task<bool> AnyAsync(Expression<Func<T, bool>> func);


    }
}

