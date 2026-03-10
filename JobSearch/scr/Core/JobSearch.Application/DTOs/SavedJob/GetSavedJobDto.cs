using System;

namespace JobSearch.Application.DTOs.SavedJob
{
    public record GetSavedJobDto(
        long JobId,
        string JobName,
        string EmployerName,
        string EmployerProfileUrl,
        string JobType,
        int MinSalary,
        int MaxSalary,
        string Range,
        string CategoryName,
        string City,
        string Country,
        DateTime EndedAt
    );
}
