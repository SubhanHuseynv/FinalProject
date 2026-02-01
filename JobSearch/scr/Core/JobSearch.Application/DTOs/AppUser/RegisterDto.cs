using JobSearch.Application.DTOs.Candidate;
using JobSearch.Application.DTOs.Employer;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.DTOs.AppUser
{
    public record RegisterDto(
        string? Profile,
        string UserName,
        string Email,
        string Password,
        string ConfirmPassword,
        GetEmployerInRegisterDto? GetEmployer,
        GetCandidateInRegisterDto? GetCandidate);
    
    
}
