using JobSearch.Domain.Entities.common;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Domain.Entities.Resume
{
    public class Education:BaseEntity
    {
        public string? Degree { get; set; }
        public string Field { get; set; }
        public DateOnly StartDate { get; set; }
        public DateOnly EndDate { get; set; }
        public string? Description { get; set; }
        //relations
        public long SchoolId { get; set; }
        public School School { get; set; }
        public long? MyResumeId { get; set; }
        public MyResume? Resume { get; set; }
    }
}
