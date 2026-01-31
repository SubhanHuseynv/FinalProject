using JobSearch.Domain.Entities.common;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Domain.Entities.Resume
{
    public class MyResume:BaseAccountable
    {
        public string Email { get; set; }
        public string? Number { get; set; }
        public ICollection<string>? Links { get; set; }
        public string? Overview { get; set; }
        //relations
        public ICollection<CV> CVs { get; set; }
        public ICollection<Experience>? Experiences { get; set; }
        public ICollection<Education>? Educations { get; set; }

        public long CandidateId { get; set; }
        public CandidateUser Candidate { get; set; }
    }
}
