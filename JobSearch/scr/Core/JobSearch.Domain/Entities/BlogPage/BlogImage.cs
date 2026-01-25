using JobSearch.Domain.Entities.common;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Domain.Entities.BlogPage
{
    public class BlogImage:BaseEntity
    {
        public string ImageName { get; set; }
        public bool IsPrimary { get; set; }
        //relation
        public Blog Blog { get; set; }
        public long BlogId { get; set; }
        public BlogShare BlogShare { get; set; }
    }
}
