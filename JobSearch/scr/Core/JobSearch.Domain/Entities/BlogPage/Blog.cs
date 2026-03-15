using JobSearch.Domain.Entities.common;
using System.Reflection.Metadata.Ecma335;

namespace JobSearch.Domain.Entities.BlogPage
{
    public class Blog:BaseNameable
    {
        public string MainContent { get; set; }
        public string Link { get; set; }
        public string? VideoUrl { get; set; }
        public string? VideoName { get; set; }
        //relations
        public Category Category { get; set; }
        public long CategoryId { get; set; }
        public ICollection<BlogTag> BlogTags { get; set; }
        public ICollection<BlogImage> BlogImages { get; set; }

        public EmployerUser EmployerUser { get; set; }
        public long EmployerUserId { get; set; }

        public ICollection<Comment> Comments { get; set; }
    }
}
