using JobSearch.Domain.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace JobSearch.Persistence.Configurations.Relations
{
    internal class CandidateSavedJobConfiguration : IEntityTypeConfiguration<CandidateSavedJob>
    {
        public void Configure(EntityTypeBuilder<CandidateSavedJob> builder)
        {
            builder.HasKey(x => new { x.CandidateId, x.JobId });
        }
    }
}
