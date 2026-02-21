using JobSearch.Domain.Entities;
using Microsoft.AspNetCore.Http;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Net.NetworkInformation;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.DTOs.UserProfile
{
    public record PutUserProfileDto
   (
    string? Name,
    IFormFile? Profile,
    string? Bio,
    IEnumerable<string>? Links,

    string? Username,
    string? Password,
    string? OldPassword
        );
}
//ring? Profile { get; set; }
//public string? Bio { get; set; }
//public List<string>? Links { get; set; }
//public string Name { get; set; }
//public string? Surname { get; set; }
//public CandidateUser? Candidate { get; set; }
//public EmployerUser? Employer { get; set; }
//public bool IsBlocked { get; set; } = false;