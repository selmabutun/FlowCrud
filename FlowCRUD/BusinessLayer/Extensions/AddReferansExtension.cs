using Microsoft.Extensions.DependencyInjection;
using System.ComponentModel.Design;
using BusinessLayer.Interfaces;

namespace BusinessLayer.Extensions
{
	public static class AddReferansExtension
	{
		private static IServiceCollection _serviceCollection;
		public static void Configure(IServiceCollection serviceCollection)
		{
			_serviceCollection = serviceCollection;
		}
		public static void AddReferans()
		{
			var appReferansService = _serviceCollection.BuildServiceProvider().GetService<IUserService>() ?? null;
			if (appReferansService != null)
			{
				appReferansService.SaveUserToRedis();
			}
		}
	}
}
