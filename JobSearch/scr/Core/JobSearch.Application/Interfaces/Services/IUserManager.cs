

using JobSearch.Application.DTOs.UserManager;

namespace JobSearch.Application.Interfaces.Services
{
    public interface IUserManager
    {
        Task<IReadOnlyList<GetUserItemDto>> GetAllUsersAsync(int page = 0,int take = 0);
        Task<GetUserDto> GetByIdAsync(string id);
        Task UpdateAsync(string id, PutUserDto userDto);
        Task BlockAsync(string id, BlockUserDto userDto);


    }
}
