using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Domain.Entities
{
    public class CandidateJob
    {
        public long CandidateId { get; set; }
        public CandidateUser Candidate { get; set; }
        public long JobId { get; set; }
        public Job Job { get; set; }
    }
}
