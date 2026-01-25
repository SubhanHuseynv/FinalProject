using JobSearch.Domain.Entities.BlogPage;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Persistence.Configurations.BlogPage
{
    internal class BlogConfiguration:IEntityTypeConfiguration<Blog>
    {

        public void Configure(EntityTypeBuilder<Blog> builder)
        {
            builder.Property(b => b.Name)
                .IsRequired();

            builder.Property(b=>b.CategoryId)
                .IsRequired();
            //builder.Property(b=>b.Image).IsRequired();  
        }
    }
}
