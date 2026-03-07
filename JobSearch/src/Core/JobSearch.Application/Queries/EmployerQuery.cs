using JobSearch.Application.Utilities.Enums;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.Queries
{
    public sealed record EmployerQuery
    (
       string? Keyword,
       long CityId,
       long CountryId,
       long JobCategoryId,
       EmployerSort sort = EmployerSort.Newest,
       int take = 0,
       int page = 0
    );
}
