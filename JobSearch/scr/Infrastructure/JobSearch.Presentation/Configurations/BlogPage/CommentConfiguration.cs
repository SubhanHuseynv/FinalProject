using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Persistence.Configurations.BlogPage
{
    internal class CommentConfiguration : IEntityTypeConfiguration<Domain.Entities.BlogPage.Comment>
    {
        public void Configure(EntityTypeBuilder<Domain.Entities.BlogPage.Comment> builder)
        {
            builder.Property(c => c.Content).IsRequired();
            builder.Property(c => c.CreatedBy).IsRequired().HasColumnType("varchar(150)");
        }
    }
}
