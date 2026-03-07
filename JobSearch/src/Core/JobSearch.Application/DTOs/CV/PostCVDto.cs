using Microsoft.AspNetCore.Http;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.DTOs.CV
{
    public record PostCVDto
    (
        IFormFile CVs,
        long ResumeId
        );
}
