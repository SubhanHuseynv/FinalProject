using JobSearch.Application.Interfaces.Repositories;
using JobSearch.Domain.Entities;
using JobSearch.Persistence.Contexts;
using JobSearch.Persistence.Implementations.Repository;


namespace JobSearch.Persistence.Implementations.Repositories
{
    internal class CandidateRepository:Repository<CandidateUser>,ICandidateRepository
    {
        public CandidateRepository(AppDbContext context):base(context)
        {
        }
    }
}
