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
    internal class CategoryConfiguration : IEntityTypeConfiguration<Category>
    {
        public void Configure(EntityTypeBuilder<Category> builder)
        {
            builder
                .Property(c => c.Name)
                .IsRequired()
                .HasColumnType("varchar(100)");
            builder
                .HasIndex(c => c.Name)
                .IsUnique();
            builder.Property(c => c.Image)
                .HasColumnType("nvarchar(200)");
            builder.Property(c => c.SecureUrl)
                .IsRequired();
            builder.Property(c => c.PublicId)
                .IsRequired();

        }
    }
}
