using JobSearch.Domain.Entities.common;
using JobSearch.Domain.Enums;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Domain.Entities
{
    public class Job : BaseNameable
    {
        public string Description { get; set; }
        public int MinSalary { get; set; }
        public int MaxSalary { get; set; }
        public DateTime EndDate { get; set; }
        public EnglishFluency English { get; set; }
        public int Experience { get; set; }
        public Expertise Expertise { get; set; }
        public JobType Type { get; set; }
        public SalaryRange Range { get; set; }
        public List<string> Responsibilities { get; set; }
        public List<string> RequiredSkills { get; set; }
        public List<string> Benefits { get; set; }

        //relations
        public long CategoryId { get; set; }
        public Category Category { get; set; }
        public ICollection<JobSkill> JobSkill { get; set; }

        public long EmployerUserId { get; set; }
        public EmployerUser Employer { get; set; }
        

        public ICollection<CandidateJob> CandidateJob { get; set; }
        public ICollection<CandidateSavedJob> CandidateSavedJobs { get; set; }

    }
}
