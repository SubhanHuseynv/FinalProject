using JobSearch.Domain.Enums;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.DTOs.Job
{
    public record GetJobItemDto(
        long Id,
        string Name,
        int MinSalary,
        int MaxSalary,
        string Expertise,
        string JobType,
        string Range,
        string CategoryName,
        string Country,
        string City,
        DateTime EndedAt,
        string EmployerName,
        string EmployerProfile,
        string English,
        string DeadlineStatus);
}

