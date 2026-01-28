using JobSearch.Domain.Entities.common;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Domain.Entities.Resume
{
    public class CV:BaseEntity
    {
        public ICollection<string> CVs { get; set; }
        public bool IsPrimary { get; set; }

        //relations
        public long ResumeId { get; set; }
        public MyResume Resume { get; set; }
    }
}
