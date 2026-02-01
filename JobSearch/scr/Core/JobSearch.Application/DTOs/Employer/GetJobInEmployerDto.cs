using JobSearch.Domain.Enums;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.DTOs.Employer
{
    public record GetJobInEmployerDto(
        long id,
        string Name,
        string JobType,
        DateOnly CreatedAt,
        int MinSalary,
        int MaxSalary);


}