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
        public ICollection<EmployerUser> Employers { get; set; }
        public ICollection<Job> Jobs { get; set; }
        public Country Country { get; set; }
        public long CountryId { get; set; }
    }
}
