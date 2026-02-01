using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.DTOs.Employer
{
    public record GetCandidateInEmployerDto(
        string Image,
        string Name,
        string Headline
        );
    
    
}
