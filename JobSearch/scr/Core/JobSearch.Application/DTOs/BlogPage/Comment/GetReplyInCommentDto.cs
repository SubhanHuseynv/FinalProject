using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.DTOs.BlogPage.Comment
{
    public record GetReplyInCommentDto
    (
         long id,
         string UserId,
        DateOnly CreatedAt,
        string CreatedBy,
        string CreatedByName,
        string SecureUrl,
        string Content,
        int ReplyCount
        );
}
