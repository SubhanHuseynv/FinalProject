using JobSearch.Domain.Entities.common;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Domain.Entities
{
    public class Skill:BaseNameable
    {
        public ICollection<CategorySkill> CategorySkill { get; set; }
        public ICollection<JobSkill> JobSkill { get; set; }
    }
}
