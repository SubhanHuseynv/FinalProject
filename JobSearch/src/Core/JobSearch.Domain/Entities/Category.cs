using JobSearch.Domain.Entities.common;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Domain.Entities
{
    public class Category:BaseNameable
    {
        public ICollection<Job> Jobs {  get; set; }
        public string Image { get; set; }
        public string SecureUrl { get; set; }
        public string PublicId { get; set; }


    }
}
