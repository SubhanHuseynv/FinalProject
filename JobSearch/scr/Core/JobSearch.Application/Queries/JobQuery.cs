using JobSearch.Application.Utilities.Enums;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.Queries
{
    public sealed record JobQuery(
        string? Keyword,
        int? CategoryId,
        ICollection<int>? JobType,
        ICollection<int>? Experience,
        int? CountryId,
        int? CityId,
         int page = 1,
        int take = 18,
        int minSalary = 0,
        int maxSalary = 20000,
        JobSort? Sort = JobSort.Newest
        );
}
