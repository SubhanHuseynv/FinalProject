using JobSearch.Domain.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Persistence.Configurations.Relations
{
    internal class EmployerCandidateConfiguration : IEntityTypeConfiguration<EmployerCandidate>
    {
        public void Configure(EntityTypeBuilder<EmployerCandidate> builder)
        {
            builder.HasKey(e => new { e.EmployerId, e.CandidateId });
        }
    }
}
