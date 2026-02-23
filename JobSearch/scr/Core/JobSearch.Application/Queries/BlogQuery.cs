using JobSearch.Application.Utilities.Enums;
using Microsoft.AspNetCore.Authentication.Cookies;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Linq.Expressions;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.Queries
{
    public sealed record BlogQuery(
        string? Keyword,
        int? CategoryId,
        ICollection<long>? TagIds,
        long? EmployerId,
        BlogSort? Sort=BlogSort.Newest,
        int page=1,
        int take=4
        );
    
    
}