using Microsoft.AspNetCore.Http;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.DTOs.AppUser
{
    public record CandidateRegisterDto
    (
        string Name,
        string Surname,
        string Username,
        string Email,
        string Password,
        string ConfirmPassword,
        string Headline,

        IFormFile? Profile,
        string? Bio
        );
}
