using JobSearch.Domain.Entities;
using JobSearch.Domain.Entities.common;
using JobSearch.Persistence.Contexts.Common;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.ChangeTracking;
using System.Reflection;
using System.Xml;
using A = JobSearch.Domain.Entities.BlogPage;


namespace JobSearch.Persistence.Contexts
{
    internal class AppDbContext : IdentityDbContext<AppUser>
    {
        public AppDbContext(DbContextOptions<AppDbContext> opt) : base(opt) { }


        public override Task<int> SaveChangesAsync(CancellationToken cancellationToken = default)
        {
            var trackers = ChangeTracker.Entries<BaseAccountable>();
            foreach (var tracker in trackers)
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
        public DbSet<A.Blog> Blogs { get; set; }
        public DbSet<A.Category> BlogCategories { get; set; }
        public DbSet<A.Tag> Tags { get; set; }
        public DbSet<A.BlogTag> BlogTags { get; set; }

        public DbSet<EmployerUser> EmployerUsers { get; set; }
        public DbSet<CandidateUser> CandidateUsers { get; set; }
        public DbSet<CandidateJob> CandidateJobs { get; set; }
        public DbSet<CandidateSavedJob> CandidateSavedJobs { get; set; }
        public DbSet<EmployerCandidate> EmployerCandidates { get; set; }

        public DbSet<A.Comment> Comments { get; set; }
    }
}
