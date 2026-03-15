using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.DTOs.BlogPage.Comment
{
    public record GetCommentItemDto
    (
        long id,
        string UserId,
        string CreatedBy,
        string CreatedByName,
        string Content,
        DateOnly CreatedAt,
        string SecureUrl,
        int ReplyCount
        );
}
