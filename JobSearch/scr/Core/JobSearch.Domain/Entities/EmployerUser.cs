using JobSearch.Domain.Entities;
using JobSearch.Domain.Entities.BlogPage;
using JobSearch.Domain.Entities.common;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Domain.Entities
{
    public class EmployerUser:BaseAccountable
    {

        public string About { get; set; }
        public int CompanySize { get; set; }
        public string? Address { get; set; }
        public string? MapAddress { get; set; }

        //relations
        public long CityId { get; set; }
        public City City { get; set; }
        public ICollection<Job> Jobs { get; set; }
        public ICollection<EmployerCandidate> EmployerCandidate { get; set; }

        public AppUser AppUser { get; set; }
        public string? AppUserId { get; set; }

        public  ICollection<Blog> Blogs{ get; set; }

    }
}
//Employer - jobs, submit job, saved candidate, website, company size, about, adres location