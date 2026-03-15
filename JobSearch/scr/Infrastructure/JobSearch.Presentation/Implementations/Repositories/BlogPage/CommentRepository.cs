using JobSearch.Application.Interfaces.Repositories.BlogPage;
using JobSearch.Domain.Entities.BlogPage;
using JobSearch.Persistence.Contexts;
using JobSearch.Persistence.Implementations.Repository;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Persistence.Implementations.Repositories.BlogPage
{
    internal class CommentRepository:Repository<Comment>, ICommentRepository
    {
        public CommentRepository(AppDbContext context):base(context)
        {
        }
    }
}
