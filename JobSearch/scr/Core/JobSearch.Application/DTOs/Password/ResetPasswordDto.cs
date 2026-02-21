using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.DTOs.Password
{
    public record ResetPasswordDto
    (
        string email,
        string token,
        string NewPassword
        );
}
