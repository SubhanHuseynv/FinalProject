using JobSearch.Domain.Entities;
using JobSearch.Domain.Entities.common;
using JobSearch.Persistence.Contexts.Common;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Reflection;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Persistence.Contexts
{
    internal class AppDbContext:DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> opt):base(opt){ }


        public override Task<int> SaveChangesAsync(CancellationToken cancellationToken = default)
        {
          var trackers=  ChangeTracker.Entries<BaseAccountable>();
            foreach(var tracker in trackers)
            {
                switch (tracker.State)
                {
                     case EntityState.Added:
                        tracker.Entity.CreatedAt = DateTime.UtcNow;
                            break;
                      case EntityState.Modified:
                        var result = tracker.OriginalValues.GetValue<bool>(nameof(Category.IsDeleted)) != tracker.CurrentValues.GetValue<bool>(nameof(Category.IsDeleted));
                        if (!result)
                            tracker.Entity.ModifiedAt = DateTime.UtcNow;
                        break;



                }


            }

            return base.SaveChangesAsync(cancellationToken);
        }


        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.ApplyAllFilter();
            modelBuilder.ApplyConfigurationsFromAssembly(Assembly.GetExecutingAssembly());
            base.OnModelCreating(modelBuilder);
        }
        

        public DbSet<Job> Jobs { get; set; }
        public DbSet<Category> Categories { get; set; }
        public DbSet<Skill> Skills { get; set; }
        public DbSet<JobSkill> JobSkills { get; set; }
        public DbSet<Country> Countries { get; set; }
        public DbSet<City> Cities { get; set; }
    }
}
