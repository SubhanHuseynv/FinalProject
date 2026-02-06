using JobSearch.Application.DTOs.Candidate;
using JobSearch.Application.DTOs.Employer;
using Microsoft.AspNetCore.Http;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.DTOs.AppUser
{
    public record RegisterDto(
        string Name,
        string? Surname,
        IFormFile? Profile,
        string? Bio,
        string UserName,
        string Email,
        string Password,
        string ConfirmPassword,
        GetEmployerInRegisterDto? GetEmployer,
        GetCandidateInRegisterDto? GetCandidate,
        bool isEmployer=false);
    
    
}
//public string? Bio { get; set; }
//public List<string>? Links { get; set; }