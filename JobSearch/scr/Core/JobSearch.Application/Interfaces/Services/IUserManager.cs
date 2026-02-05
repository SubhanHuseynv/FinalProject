using JobSearch.Application.DTOs.Admin;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.Interfaces.Services
{
    public interface IUserManager
    {
        Task<IReadOnlyList<GetUserItemDto>> GetAllUsers();
    }
}
