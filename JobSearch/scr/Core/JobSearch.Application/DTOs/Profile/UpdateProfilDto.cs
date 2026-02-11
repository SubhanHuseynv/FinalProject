using Microsoft.AspNetCore.Http;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.DTOs.Profil
{
    public record UpdateProfilDto(
        string Name,
        string? Username,
        string? Email,
        string? Password,
        string? OldPassword,
        IFormFile? Profil,
        string? Bio,
        ICollection<string>? Links,
        GetCandidateInUpdateProfileDto? GetCandidate,
        GetEmployerInUpdateProfileDto? GetEmployer


        );
    
    
}
