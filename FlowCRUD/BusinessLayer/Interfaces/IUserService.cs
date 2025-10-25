using Entities.Concrete;
using static ModelDTO.User.UserLoginDto;

namespace BusinessLayer.Interfaces
{
	public interface IUserService : IGenericService<TUser>
	{
		Task SaveUserToRedis();
		Task<List<TUser>> GetUserFromRedis();
		Task<TUser> CheckUserAsync(LoginModelDto appUserLoginDto);
		Task<TUser> FindByNameAsync(string userName);
		Task<List<TUser>> GetUserActiveAsync(byte state);
		Task<TUser> GetUserGuidAsync(Guid guid);
	}
}
