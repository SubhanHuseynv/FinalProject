using JobSearch.Domain.Entities.common;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Domain.Entities.BlogPage
{
    public class Tag:BaseNameable
    {
        public ICollection<BlogTag> BlogTags { get; set; }

    }
}
