using JobSearch.Domain.Entities.common;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Domain.Entities.BlogPage
{
    public class Category:BaseNameable
    {
        public ICollection<Blog> Blogs { get; set; }
    }
}
