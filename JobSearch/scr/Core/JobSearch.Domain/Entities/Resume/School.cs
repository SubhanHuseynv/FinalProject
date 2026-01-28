using JobSearch.Domain.Entities.common;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Domain.Entities.Resume
{
    public class School:BaseNameable
    {
        public string Image { get; set; }
        //relations
        public ICollection<Education> Educations { get; set; }


    }
}
