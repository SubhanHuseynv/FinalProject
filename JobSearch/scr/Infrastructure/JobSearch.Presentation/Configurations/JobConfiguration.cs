using JobSearch.Domain.Entities;
using JobSearch.Domain.Enums;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Persistence.Configurations
{
    internal class JobConfiguration:IEntityTypeConfiguration<Job>
    {

        public void Configure(EntityTypeBuilder<Job> builder)
        {
            builder
                 .Property(j => j.Name)
                 .IsRequired()
                 .HasColumnType("varchar(150)");


            builder
                .Property(j => j.Description)
                .IsRequired();


            builder.Property(j => j.Responsibilities)
                .IsRequired();

            builder
                .Property(j => j.MinSalary)
                .IsRequired()
                .HasColumnType("int");


            builder
            .Property(j => j.MaxSalary)
            .IsRequired()
            .HasColumnType("int");


            builder
            .Property(j => j.Experience)
            .IsRequired()
            .HasColumnType("tinyint");


            builder.Property(j => j.EndDate)
                .IsRequired();
        }
    }
}
