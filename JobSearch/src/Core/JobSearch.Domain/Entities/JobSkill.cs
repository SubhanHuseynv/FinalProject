using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Domain.Entities
{
    public class JobSkill
    {
        public long JobId { get; set; }
        public Job Job { get; set; }
        public long SkillId { get; set; }
        public Skill Skill { get; set; }
    }
}
