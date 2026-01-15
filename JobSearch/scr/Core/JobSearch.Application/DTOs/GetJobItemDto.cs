using JobSearch.Domain.Enums;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.DTOs
{
    public class GetJobItemDto(long Id,
        string Name,
        int MinSalary,
        int MaxSalary,
        int Expertise,
        int Range,
        string CategoryName);
   
}

