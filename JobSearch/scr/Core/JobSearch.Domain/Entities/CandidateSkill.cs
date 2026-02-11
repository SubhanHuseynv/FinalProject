using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Domain.Entities
{
    public class CandidateSkill
    {
        public CandidateUser CandidateUser { get; set; }
        public long CandidateUserId { get; set; }
        public Skill Skill { get; set; }
        public long SkillId { get; set; }
    }
}
