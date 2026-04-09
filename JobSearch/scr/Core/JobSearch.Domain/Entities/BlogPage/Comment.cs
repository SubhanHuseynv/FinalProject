using JobSearch.Domain.Entities.common;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Domain.Entities.BlogPage
{
    public class Comment:BaseAccountable
    {
        public string Content { get; set; }
        //relations
        public Blog Blog { get; set; }
        public long BlogId { get; set; }
        public AppUser User { get; set; }
        public string UserId { get; set; }

        public long? CommentId { get; set; }
        public Comment? ReplyComment { get; set; }

        public ICollection<Comment> Comments { get; set; }
    }
}
