using JobSearch.Application.Interfaces.Repositories;
using JobSearch.Application.Utilities.Enums;
using JobSearch.Domain.Entities.common;
using JobSearch.Persistence.Contexts;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Linq.Expressions;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Persistence.Implementations.Repository
{
    internal class Repository<T>:IRepository<T> where T : BaseEntity,new()
    {
        private readonly AppDbContext _context;
        private readonly DbSet<T> _dbset;

        public Repository(AppDbContext context)
        {
            _context = context;
            _dbset =_context.Set<T>();
        }


        //includes basqa neler var idi : filter, sorting ,paging
        public async Task <IReadOnlyList<T>> GetAllAsync(
            List<Expression<Func<T, bool>>>? filters=null,
            Expression<Func<T, object>>? sort = null,
            int page=1,
            int take=18,
            bool isDesc=false,
            params string[] includes
            )
        {
            IQueryable<T> query = _dbset.AsNoTracking();

            if(filters is not null && filters.Count > 0)
            {
                foreach (var filter in filters)
                {
                        query = query.Where(filter);
                }
            }
            if(sort is not null)
            {
                if (!isDesc)
                { query = query.OrderBy(sort); }
                else
                {
                    query = query.OrderByDescending(sort);
                }

            }
            //mes: 3 e vurduqda 3*take gedecey qalanlar gelecey ama 
            //skip 3 yazdiqda 3 de skip edir

            if(page >0 && take > 0)
            {
                query = query.Skip((page-1)*take);
                query = query.Take(take);
            }

            if(includes is not null)
            {
                query=_getIncludes(query, includes);
            }

           return await query.ToListAsync();
        }

        public async Task<int> GetCountAsync(List<Expression<Func<T, bool>>>? filters = null)
        {
            IQueryable<T> query = _dbset.AsNoTracking();

            if (filters is not null && filters.Count > 0)
            {
                foreach (var filter in filters)
                {
                    query = query.Where(filter);
                }
            }
            return await query.CountAsync();
        }

        public async Task<T> GetByIdAsync(long id, params string[] includes)
        {
            IQueryable<T> query = _dbset;
            if(includes is not null)
            {
                query = _getIncludes(query, includes);
            }


            return await query.FirstOrDefaultAsync(x => x.Id == id);
        }
        public void Create(T entity)
        {
            _dbset.Add(entity);
        }
        public void Update(T entity)
        {
            _dbset.Update(entity);
            //_context.Update(entity);
        }
        public void Delete(T entity)
        {
            _dbset.Remove(entity);
        }

        public async Task SaveChangesAsync()
        {
            await _context.SaveChangesAsync();
        }

        public async Task<bool> AnyAsync(Expression<Func<T,bool>>  func)
        {
            return await _dbset.AnyAsync(func);
        }


        private IQueryable<T> _getIncludes(IQueryable<T> query,params string[] includes)
        {
            foreach(string include in includes)
            {
               query = query.Include(include);
            }
            return query;
        }
        
    }
}
