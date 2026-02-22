using JobSearch.Application.Utilities.Enums;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.Queries
{
    public sealed record CandidateQuery
    (
        
        ICollection<long>? SkillIds,
        string? Keyword,
        long? CityId,
        long? CountryId,
        long? EmloyerId,
        CandidateSort? sort=CandidateSort.Newest,
        int page=0,
        int take = 0,
        int MinExpectedSalary = 0,
        int MaxExpectedSalary = 20000
        );
}
