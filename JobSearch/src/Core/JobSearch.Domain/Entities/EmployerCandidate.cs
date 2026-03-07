using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;


namespace JobSearch.Domain.Entities
{
    public class EmployerCandidate 
    {
        public long CandidateId { get; set; }
        public long EmployerId { get; set; }
        public CandidateUser Candidate { get; set; }
        public EmployerUser Employer { get; set; }
    }
}
