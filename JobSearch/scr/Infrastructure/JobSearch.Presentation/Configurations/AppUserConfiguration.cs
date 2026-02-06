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
    internal class AppUserConfiguration : IEntityTypeConfiguration<AppUser>
    {
        public void Configure(EntityTypeBuilder<AppUser> builder)
        {
            builder.Property(a => a.Profile).HasColumnType("nvarchar(255)");
            builder.Property(a => a.Name).IsRequired().HasColumnType("varchar(250)");
            builder.Property(a => a.Surname).HasColumnType("varchar(250)");

        }
    }
}
