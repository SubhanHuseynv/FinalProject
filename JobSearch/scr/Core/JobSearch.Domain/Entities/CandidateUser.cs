using JobSearch.Domain.Entities.common;
using JobSearch.Domain.Entities.Resume;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Domain.Entities
{
    public class CandidateUser : BaseNameable
    {
        public string Surname { get; set; }
        public bool IsShown { get; set; } = false;

        //relations

        public MyResume Resume { get; set; }
        public ICollection<EmployerCandidate> EmployerCandidates { get; set; }

        public ICollection<CandidateJob> CandidateJobs { get; set; }
    }
}
