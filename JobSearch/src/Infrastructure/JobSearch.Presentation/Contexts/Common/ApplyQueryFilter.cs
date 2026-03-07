using JobSearch.Domain.Entities;
using JobSearch.Domain.Entities.common;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Persistence.Contexts.Common
{
    internal static class ApplyQueryFilter
    {
        public static void ApplyAllFilter(this ModelBuilder builder)
        {
            builder.ApplyFilter<Job>();
            builder.ApplyFilter<Category>();
            builder.ApplyFilter<Skill>();
            builder.ApplyFilter<City>();
            builder.ApplyFilter<Country>();
            builder.ApplyFilterAppUser<AppUser>();

        }

        public static void ApplyFilter<T>(this ModelBuilder builder)where T:BaseEntity,new()
        {
            builder.Entity<T>().HasQueryFilter(x => x.IsDeleted == false);
        }
        public static void ApplyFilterAppUser<T>(this ModelBuilder builder)where T:AppUser,new()
        {
            builder.Entity<T>().HasQueryFilter(x => x.IsBlocked == false);
        }
    }
}
