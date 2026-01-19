using JobSearch.Domain.Entities.common;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Domain.Entities
{
    public class City:BaseNameable
    {
        //relations
        public ICollection<Job> Jobs { get; set; }
    }
}
