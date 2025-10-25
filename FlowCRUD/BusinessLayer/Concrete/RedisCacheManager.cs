using BusinessLayer.Interfaces;
using DataAccess.Interface;
using Entities.Concrete;
using log4net;
using LogLayer.Interfaces;
using StackExchange.Redis;

namespace BusinessLayer.Concrete
{
	public class RedisCacheManager : ICacheService
	{
		private readonly IConnectionMultiplexer _redisCon;
		private readonly IDatabase _cache;
		private TimeSpan ExpireTime => TimeSpan.FromDays(1);
		public RedisCacheManager(IConnectionMultiplexer redisCon)
		{
			_redisCon = redisCon;
			_cache = _redisCon.GetDatabase();
		}
	
		public async Task Delete(string key)
		{
			await _cache.KeyDeleteAsync(key);
		}

		public async Task<string> GetAsync(string key)
		{
			return await _cache.StringGetAsync(key);
		}

		public async Task<bool> SetAsync(string key, string value)
		{
			return await _cache.StringSetAsync(key, value, ExpireTime);
		}
	}
}
