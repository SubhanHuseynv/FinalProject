using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.DTOs.UserProfile
{
    public record DeleteUserProfileDto
    (
        string UsernameOrEmail,
        string Password
        );
}
