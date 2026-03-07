using JobSearch.Domain.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;


namespace JobSearch.Persistence.Configurations.Relations
{
    internal class CandidateJobConfiguration : IEntityTypeConfiguration<CandidateJob>
    {
        public void Configure(EntityTypeBuilder<CandidateJob> builder)
        {
            builder.HasKey(cj => new {cj.JobId,cj.CandidateId});
        }
    }
}
