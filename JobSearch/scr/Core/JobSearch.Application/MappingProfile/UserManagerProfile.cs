using AutoMapper;
using JobSearch.Application.DTOs.UserManager;
using JobSearch.Domain.Entities;


namespace JobSearch.Application.MappingProfile
{
    internal class UserManagerProfile : Profile
    {
        public UserManagerProfile()
        {
            CreateMap<AppUser, GetUserItemDto>();
               


            //CreateMap<CandidateUser, GetCandidateInRegisterDto>();
            //CreateMap<EmployerUser, GetEmployerInRegisterDto>();

        }
    }
}
