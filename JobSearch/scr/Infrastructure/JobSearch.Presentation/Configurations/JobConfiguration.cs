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
    internal class JobConfiguration:IEntityTypeConfiguration<Job>
    {

        public void Configure(EntityTypeBuilder<Job> builder)
        {
            builder
                 .Property(j => j.Name)
                 .IsRequired()
                 .HasColumnType("varchar(150)");

            builder
                .HasIndex(j => j.Name)
                .IsUnique();

            

            //esasen configurasiyasinda bele deyek daha cox sql e data yazdirdiqda da bu problemleri aradan 
            //qaldirmaq yeni bele deyeyki, sql deki datani da filter den kecirir.
            /*
             * biz joblarin name lerin de esasen limit qoya bilerik.teleb ede bilr
             * 1.job da description a min vere bilerem meselen 
             * 2.
             * */
        }
    }
}
