using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.DTOs.Email
{
    public record EmailConfirmationDto
    (
        string userId,
        string token
        );
}
