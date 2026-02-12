using JobSearch.Application.DTOs.Candidate;
using JobSearch.Application.DTOs.Employer;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.DTOs.Profil
{
    public class GetProfileDto
    {
        public string Name { get; set; }
    public string Username { get; set; }
    public string Email { get; set; }
    public string Profil { get; set; }
    public string? Bio { get; set; }
    public ICollection<string> Links { get; set; }
        public GetCandidateInProfileDto? GetCandidate { get; set; }
        public GetEmployerInProfilDto? GetEmployer {  get; set; }
    };

}
