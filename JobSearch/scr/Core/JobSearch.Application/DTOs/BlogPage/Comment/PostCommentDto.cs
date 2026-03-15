using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.DTOs.BlogPage.Comment
{
    public record PostCommentDto
    (
        string Content,
        long BlogId,
        string UserId,
        long? CommentId
        );
}
