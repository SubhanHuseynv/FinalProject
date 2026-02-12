using AutoMapper;
using JobSearch.Application.DTOs.UserManager;
using JobSearch.Application.Interfaces.Services;
using JobSearch.Domain.Entities;
using JobSearch.Domain.Enums;
using JobSearch.Persistence.Contexts;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;



//UserManager de esasen admin in idaresi ucun yaradiliib, ve burda cox funksianalliq yoxdur sade
//sadece butun  userleri gore biler ve onlarin username,name ve surname, rollarin deyismek 
//bacariqlarina malikdri.
namespace JobSearch.Persistence.Implementations.Services
{
    internal class UserManager : IUserManager
    {
        private readonly UserManager<AppUser> _userManager;
        private readonly IMapper _mapper;
        private readonly RoleManager<IdentityRole> _roleManager;

        public UserManager(
            UserManager<AppUser> userManager,
            IMapper mapper,
            RoleManager<IdentityRole> roleManager)
        {
            _userManager = userManager;
            _mapper = mapper;
            _roleManager = roleManager;
        }
        public async Task<IReadOnlyList<GetUserItemDto>> GetAllUsersAsync(int page = 0, int take = 0)
        {
            IQueryable<AppUser> users = _userManager.Users.IgnoreQueryFilters().AsNoTracking();
            if (page > 0 && take > 0)
            {
                users = users.Skip((page - 1) * take).Take(take);
            }

            return _mapper.Map<IReadOnlyList<GetUserItemDto>>(users);


        }
        public async Task<GetUserDto> GetByIdAsync(string id)
        {
            AppUser? user = await _userManager.Users.IgnoreQueryFilters().FirstOrDefaultAsync(u => u.Id == id);
            if (user is null)
                throw new Exception("This user not found");

            GetUserDto userDto = new(
                Profile: user.Profile,
                Surname: user.Surname,
                Name: user.Name,
                Email: user.Email,
                Username: user.UserName,
                IsBlocked: user.IsBlocked,
                Roles: await _userManager.GetRolesAsync(user)
                );

            return userDto;

        }
        public async Task UpdateAsync(string id, PutUserDto userDto)
        {
            AppUser? user = await _userManager.Users.IgnoreQueryFilters().FirstOrDefaultAsync(u => u.Id == id);
            if (user is null)
                throw new Exception("This user not found");


            foreach (string role in userDto.Roles)
            {
                if (!Enum.IsDefined(typeof(Roles), role))
                {
                    throw new Exception("This role not found");
                }
            }

            if (userDto.Roles.Contains(Roles.Candidate.ToString()) && userDto.Roles.Contains(Roles.Employer.ToString()))
            {
                throw new Exception("Choose one of them, Candidate or Employer");
            }

            if (await _userManager.Users.AnyAsync(u => u.UserName == userDto.Username && u.Id != id))
            {
                throw new Exception("This Username is already exists");
            }

            var roles = await _userManager.GetRolesAsync(user);
            var dRoles = roles.Except(userDto.Roles);
            //usermanagerde olan except methodu ile ondan ozge olanlari tapdiq 
            //daha sonra ise onlari uygun userden remove etdik
            await _userManager.RemoveFromRolesAsync(user, dRoles);
            await _userManager.SetUserNameAsync(user, userDto.Username);
            
            user.Name = userDto.Name;
            if (userDto.Surname is not null)
                user.Surname = userDto.Surname;

            foreach (string role in userDto.Roles)
            {
                await _userManager.AddToRoleAsync(user, role);
            }

            await _userManager.UpdateAsync(user);
        }

        public async Task BlockAsync(string id,BlockUserDto userDto)
        {
            AppUser? user = await _userManager.Users.IgnoreQueryFilters().FirstOrDefaultAsync(u=>u.Id==id);
            if (user is null)
                throw new Exception("User not found");

            user.IsBlocked = userDto.IsBlocked;

            await _userManager.UpdateAsync(user);
        }
    }
}
//bizde hemde isblock - u isdeleted kimi de ede bilerik.