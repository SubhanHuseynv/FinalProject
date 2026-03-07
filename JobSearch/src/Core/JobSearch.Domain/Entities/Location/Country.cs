using JobSearch.Domain.Entities.common;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Domain.Entities
{
    public class Country:BaseNameable
    {
        //relations
        public ICollection<City> Cities { get; set; }
    }
}
