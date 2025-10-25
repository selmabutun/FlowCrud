using BusinessLayer.Concrete;
using BusinessLayer.Interfaces;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using StackExchange.Redis;

namespace BusinessLayer.Extensions
{
	public static class RedisConnectionExtension
	{
		public static void AddRedis(this IServiceCollection sc, IConfiguration configuration)
		{
			string redisConnectionString = configuration.GetConnectionString("Redis");
			ConnectionMultiplexer redisConnection;

			try
			{
				redisConnection = ConnectionMultiplexer.Connect(redisConnectionString);
				var redisServer = redisConnection.GetServer(redisConnection.GetEndPoints()[0]);

				if (redisConnection.IsConnected)
				{
					sc.AddSingleton<IConnectionMultiplexer>(redisConnection);
					sc.AddSingleton<ICacheService, RedisCacheManager>();
				}
			}
			catch (Exception) { }
		}
	}
}
