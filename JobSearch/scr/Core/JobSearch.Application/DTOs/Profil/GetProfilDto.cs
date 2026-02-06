using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.DTOs.Profil
{
    public record GetProfilDto
    (
        string Name,
        string? Surname,
        string Username,
        string Email,
        string Profil,
        string? Bio,
        ICollection<string>? Links,
        GetCandidateInProfileDto? getCandidate,
        GetEmployerInProfilDto? getEmployer
        );
    
}
