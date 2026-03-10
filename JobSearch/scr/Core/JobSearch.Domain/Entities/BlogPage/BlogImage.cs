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
        public string SecureUrl { get; set; }
        public string PublicId { get; set; }
        public string ImageName { get; set; }
        public bool IsPrimary { get; set; }
        //relation
        public Blog Blog { get; set; }
        public long BlogId { get; set; }
    }
}
