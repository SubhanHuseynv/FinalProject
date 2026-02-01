using JobSearch.Domain.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Persistence.Configurations
{
    internal class CandidateConfiguration : IEntityTypeConfiguration<CandidateUser>
    {
        public void Configure(EntityTypeBuilder<CandidateUser> builder)
        {
            builder.Property(c => c.Name).IsRequired().HasMaxLength(100);
            builder.Property(c=>c.Surname).IsRequired().HasMaxLength(100);
            builder.Property(c=>c.CreatedBy).HasMaxLength(100);
        }
    }
}
