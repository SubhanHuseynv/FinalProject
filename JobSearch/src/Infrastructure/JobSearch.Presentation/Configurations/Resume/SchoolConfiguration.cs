using JobSearch.Domain.Entities.Resume;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Persistence.Configurations.Resume
{
    internal class SchoolConfiguration : IEntityTypeConfiguration<School>
    {
        public void Configure(EntityTypeBuilder<School> builder)
        {
            builder.Property(s => s.Name)
                .IsRequired()
                .HasColumnType("varchar(150)");

            builder.HasIndex(s => s.Name)
                .IsUnique();

            builder.Property(s => s.SecureUrl).IsRequired();
            builder.Property(s=>s.PublicId).IsRequired();
        }
    }
}
