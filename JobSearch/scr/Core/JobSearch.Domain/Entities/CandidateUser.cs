using JobSearch.Domain.Entities.common;
using JobSearch.Domain.Entities.Resume;
using JobSearch.Domain.Enums;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Domain.Entities
{
    public class CandidateUser : BaseAccountable
    {
        public string Headline { get; set; }
        public bool IsShown { get; set; } = false;
        public int? MinExpectedSalary { get; set; }
        public int? MaxExpectedSalary { get; set; }
        public int? Age { get; set; }
        public Gender? Gender { get; set; }

        public MyResume Resume { get; set; }
        public ICollection<EmployerCandidate> EmployerCandidate { get; set; }

        public ICollection<CandidateJob> CandidateJob { get; set; }
        public ICollection<CandidateSavedJob> CandidateSavedJobs { get; set; }


        public AppUser AppUser { get; set; }
        public string AppUserId { get; set; }

        public long? CityId { get; set; }
        public City City { get; set; }

        public ICollection<CandidateSkill> CandidateSkills { get; set; }
    }
}
