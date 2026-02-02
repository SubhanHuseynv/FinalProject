using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.DTOs.Candidate
{
    public record GetCandidateInRegisterDto(
         string Headline,
        string Surname,
        string Name,
        bool isShown
        );
}
