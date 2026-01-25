
using JobSearch.Domain.Entities.common;

namespace JobSearch.Domain.Entities.BlogPage
{
    public class Blog:BaseNameable
    {
        public string Content { get; set; }
        public string MainContent { get; set; }
        //relations
        public Category Category { get; set; }
        public long CategoryId { get; set; }
        public ICollection<BlogTag> BlogTags { get; set; }
        public ICollection<BlogImage> BlogImages { get; set; }
        public ICollection<BlogShare> BlogShares { get; set; }
    }
}
