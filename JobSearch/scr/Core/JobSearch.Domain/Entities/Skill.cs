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
        public ICollection<JobSkill> JobSkill { get; set; }
        public ICollection<CandidateSkill> CandidateSkills { get; set; }
    }
}
