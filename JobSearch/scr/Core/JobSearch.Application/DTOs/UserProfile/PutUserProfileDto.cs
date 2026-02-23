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