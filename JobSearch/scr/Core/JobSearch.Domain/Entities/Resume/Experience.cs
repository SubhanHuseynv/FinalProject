using JobSearch.Domain.Entities.common;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Domain.Entities.Resume
{
    public class Experience:BaseEntity
    {
        public string Title { get; set; }
        public string Company { get; set; }
        public DateOnly StartDate { get; set; }
        public bool IsCurrent { get; set; }
        public DateOnly? EndDate { get; set; }
        public string Description { get; set; }
        public bool IsRemote { get; set; }
        //relations
        public long ResumeId { get; set; }
        public MyResume Resume { get; set; }
    }
}
