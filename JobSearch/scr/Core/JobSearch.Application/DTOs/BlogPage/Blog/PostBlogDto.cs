using JobSearch.Application.DTOs.BlogPage.Category;
using JobSearch.Application.DTOs.BlogPage.Tag;
using JobSearch.Domain.Entities.BlogPage;
using Microsoft.AspNetCore.Http;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.DTOs.BlogPage.Blog
{
    public record PostBlogDto(
        string Name,
        string MainContent,
        long Category,
        ICollection<long> GetTags,
        IFormFile MainPhoto,
        List<IFormFile>? Additional,
         long EmployerUserId
        );
}
//yoxlanmali olanlari ilk once name yox, photos shares in photos u yoxlana biler,
//Biz burda hecbir username ve createdat yazmiriqki cunki onlarin birbasa data da movcuddur.
