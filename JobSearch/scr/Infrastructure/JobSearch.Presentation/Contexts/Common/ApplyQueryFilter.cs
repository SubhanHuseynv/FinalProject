using JobSearch.Domain.Entities;
using A = JobSearch.Domain.Entities.BlogPage;
using JobSearch.Domain.Entities.common;
using Microsoft.EntityFrameworkCore;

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
            builder.ApplyFilter<A.Comment>();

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
