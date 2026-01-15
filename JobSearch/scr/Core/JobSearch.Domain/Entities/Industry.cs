using JobSearch.Domain.Entities.common;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Domain.Entities
{
    public class Industry:BaseNameable
    {
        //relations
        public List<Job>? Jobs { get; set; }
    }
}
