using JobSearch.Domain.Entities.common;
using JobSearch.Domain.Enums;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Domain.Entities
{
    public class Job:BaseNameable
    {
        public string Description { get; set; }
        public int MinSalary { get; set; }
        public int MaxSalary { get; set; }
        public string Address { get; set; }
        public EnglishFluency English { get; set; }
        public int Experience { get; set; }
        public Expertise Expertise { get; set; }
        public JobType Type { get; set; }
        public SalaryRange Range { get; set; }

        //relations
        public List<Skill> Skills { get; set; }
        public long CategoryId { get; set; }
        public Category Category { get; set; }
        public long IndustryId { get; set; }
        public Industry Industry { get; set; }


    }
}
