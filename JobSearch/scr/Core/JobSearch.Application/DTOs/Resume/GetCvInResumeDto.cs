using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.DTOs.Resume
{
    public record GetCvInResumeDto
    (
        string Cvs,
        bool IsPrimary
        );
    
}
