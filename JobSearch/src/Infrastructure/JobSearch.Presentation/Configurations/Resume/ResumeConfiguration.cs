using JobSearch.Domain.Entities.Resume;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Persistence.Configurations.Resume
{
    internal class ResumeConfiguration : IEntityTypeConfiguration<MyResume>
    {
        public void Configure(Microsoft.EntityFrameworkCore.Metadata.Builders.EntityTypeBuilder<MyResume> builder)
        {
            builder.Property(mr=>mr.Number).HasColumnType("varchar(150)");
            builder.Property(mr => mr.Email).HasColumnType("varchar(150)");
        }
    }
}
