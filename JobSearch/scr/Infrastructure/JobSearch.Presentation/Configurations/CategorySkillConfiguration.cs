using JobSearch.Domain.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace JobSearch.Persistence.Configurations
{
    internal class CategorySkillConfiguration : IEntityTypeConfiguration<CategorySkill>
    {
        public void Configure(EntityTypeBuilder<CategorySkill> builder)
        {
            builder.HasKey(cs => new {cs.SkillId,cs.CategoryId});
        }
    }
}
