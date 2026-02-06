using AutoMapper;
using JobSearch.Application.Interfaces.Repositories;
using JobSearch.Domain.Entities;
using JobSearch.Persistence.Contexts;
using JobSearch.Persistence.Implementations.Repository;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Persistence.Implementations.Repositories
{
    internal class ProfileRepository:IProfileRepository
    {
        private readonly AppDbContext _context;

        public ProfileRepository(AppDbContext context)
        {
            _context = context;
        }
        public async Task<AppUser> GetByIdAsync(string id,params string[] includes)
        {
            IQueryable<AppUser> query = _context.Users;
            if(includes is not null)
            {
                query =_getPath(query, includes);
            }

            AppUser? user =await query.FirstOrDefaultAsync(u=>u.Id==id);
            return user;


        }
        




         private IQueryable<AppUser> _getPath(IQueryable<AppUser> query, params string[] includes)
        {
            foreach(string include in includes)
            {
               query = query.Include(include);
            }
            return query;
        }
        
    }
}
