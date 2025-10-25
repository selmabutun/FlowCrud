using BusinessLayer.Interfaces;
using DataAccess.Interface;
using Entities.Concrete;
using log4net;
using LogLayer.Interfaces;
using ModelDTO.Enums;
using Newtonsoft.Json;
using static ModelDTO.User.UserLoginDto;

namespace BusinessLayer.Concrete
{
	public class UserManager : GenericManager<TUser>, IUserService
	{
		private readonly IGenericDal<TUser> _genericDal;
		private readonly ILogService _logService;
		private readonly ICacheService _redisCacheManager;
		private readonly ILog _log;
		public UserManager(IGenericDal<TUser> genericDal, ILogService logService) : base(genericDal)
		{
			_genericDal = genericDal;
			_logService = logService;
			_logService.Configure();
			_log = LogManager.GetLogger(GetType());
		}

		public async Task SaveUserToRedis()
		{
			List<TUser> list = await GetUserFromRedis();
			if (list != null)
			{
				list = await _genericDal.GetAllAsync();
				string serialized = JsonConvert.SerializeObject(list);
				_log.Info("Users saved to redis:" + serialized);
				await _redisCacheManager.SetAsync("users", serialized);
			}
			else
			{
				string serialized = JsonConvert.SerializeObject(list);
				_log.Info("Users taken from redis:" + serialized);
			}
		}
		public async Task<List<TUser>> GetUserFromRedis()
		{
			//var data = await _redisCacheManager.GetAsync("users");
			List<TUser> list = null;
			//if (data != null)
			//{
			//	list = JsonConvert.DeserializeObject<List<TUser>>(data);
			//}
			return list;
		}
		public async Task RemoveUserFromRedis()
		{
			await _redisCacheManager.Delete("user");
		}

		public async Task<TUser> CheckUserAsync(LoginModelDto appUserLoginDto)
		{
			_log.Info("CheckUserAsync: " + appUserLoginDto);
			return await _genericDal.GetAsync(I => I.Username == appUserLoginDto.Username && I.Password == appUserLoginDto.Password && I.Type != Enums.UserType.WEBSERVICEUSER.ToString());
		}

		public async Task<TUser> FindByNameAsync(string userName)
		{
			return await _genericDal.GetAsync(I => I.Username == userName);
		}

		public async Task<List<TUser>> GetUserActiveAsync(byte state)
		{
			return await _genericDal.GetAllAsync(I => I.Status == state);
		}

		public async Task<TUser> GetUserGuidAsync(Guid guid)
		{
			return await _genericDal.GetAsync(x => x.UId == guid);
		}
	}
}
