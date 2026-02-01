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
    internal class EmployerConfiguration : IEntityTypeConfiguration<EmployerUser>
    {
        public void Configure(EntityTypeBuilder<EmployerUser> builder)
        {
            builder.Property(c => c.Name).IsRequired().HasMaxLength(200);
            builder.Property(c => c.Address).HasMaxLength(255);
            builder.Property(c => c.MapAddress).HasMaxLength(255);
            builder.Property(c=>c.CreatedBy).IsRequired().HasMaxLength(200);
        }
    }
}
