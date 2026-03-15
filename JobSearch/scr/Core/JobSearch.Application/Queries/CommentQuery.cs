using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.Queries
{
    public sealed record CommentQuery
    (
        long BlogId = 0 
        );
}
