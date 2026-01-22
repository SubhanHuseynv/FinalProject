using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Domain.Entities.BlogPage
{
    public class BlogTag
    {
        public long BlogId { get; set; }
        public Blog Blog { get; set; }
        public long TagId { get; set; }
        public Tag Tag { get; set; }
    }
}
