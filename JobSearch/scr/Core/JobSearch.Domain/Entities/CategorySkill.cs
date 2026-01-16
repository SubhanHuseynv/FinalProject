using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Domain.Entities
{
    public class CategorySkill
    {
        public long CategoryId { get; set; }
        public Category Category { get; set; }
        public long SkillId { get; set; }
        public Skill Skill { get; set; }
    }
}
