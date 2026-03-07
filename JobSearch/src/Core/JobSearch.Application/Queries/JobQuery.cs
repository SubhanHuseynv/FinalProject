using JobSearch.Application.Utilities.Enums;

namespace JobSearch.Application.Queries
{
    public sealed record JobQuery(
        string? Keyword,
        int? CategoryId,
        ICollection<int>? JobType,
        ICollection<int>? Experience,
        int? CountryId,
        int? CityId,
        long? EmployerId,
         int page = 0,
        int take = 0,
        int minSalary = 0,
        int maxSalary = 20000,
        JobSort? Sort = JobSort.Newest
        );
}
