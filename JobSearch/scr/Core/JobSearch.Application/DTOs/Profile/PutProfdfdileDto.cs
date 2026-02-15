using Microsoft.AspNetCore.Http;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.DTOs.Profil
{
    public class PutProfdfdileDto
    {
        public string Name { get; set; }
        public string? Username { get; set; }
        public string? Email { get; set; }
        public string? Password { get; set; }
        public string? OldPassword { get; set; }
        public IFormFile? Profile { get; set; }
        public string? Bio { get; set; }
        public ICollection<string>? Links { get; set; }
        public PutCandidateInPutProfileDto? GetCandidate { get; set; }
        public GetEmployerInPutProfileDto? GetEmployer { get; set; }


        };
    
    
}
