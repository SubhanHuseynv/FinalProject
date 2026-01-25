using JobSearch.Domain.Entities.common;


namespace JobSearch.Domain.Entities.BlogPage
{
    public class BlogShare:BaseEntity
    {
        public string URL { get; set; }
        //relations
        public BlogImage BlogImage { get; set; }
        public long BlogImageId { get; set; }
    }
}
