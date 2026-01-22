
using JobSearch.Domain.Entities.common;

namespace JobSearch.Domain.Entities.BlogPage
{
    public class Blog:BaseNameable
    {
        public string Content { get; set; }
        public string MainContent { get; set; }
        public string Image { get; set; }
        public int ViewerCount { get; set; }
        //relations
        public Category Category { get; set; }
        public long CategoryId { get; set; }
    }
}
