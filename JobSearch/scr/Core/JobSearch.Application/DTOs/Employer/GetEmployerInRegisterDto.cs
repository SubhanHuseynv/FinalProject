using JobSearch.Domain.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.DTOs.Employer
{
    public record GetEmployerInRegisterDto(
       string Name,
       string About,
       int CompanySize,
       long CityId
        ); 
}
//public string About { get; set; }
//public int CompanySize { get; set; }
//public string? Address { get; set; }
//public string? MapAddress { get; set; }

////relations
//public long CityId { get; set; }
//public City City { get; set; }
//public ICollection<Job> Jobs { get; set; }
//public ICollection<EmployerCandidate> EmployerCandidate { get; set; }

//public AppUser AppUser { get; set; }
//public string? AppUserId { get; set; }