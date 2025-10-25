using BusinessLayer.Concrete;
using BusinessLayer.Interfaces;
using BusinessLayer.UnitOfWorkPattern.Concrete;
using BusinessLayer.UnitOfWorkPattern.Interfaces;
using DataAccess.Concrete.EntityFrameworkCore.Context;
using DataAccess.Concrete.EntityFrameworkCore.Repositories;
using DataAccess.Interface;
using log4net;
using LogLayer.Concrete;
using LogLayer.Interfaces;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Options;
using ModelDTO.Cache;
using SecurityLayer.AesCryptology.Concrete;
using SecurityLayer.AesCryptology.Interfaces;
using SecurityLayer.Sha256Cryptology.Concrete;
using SecurityLayer.Sha256Cryptology.Interfaces;

namespace BusinessLayer.Containers
{
	public static  class CustomIoCExtension
	{
		public static void AddDependencies(this IServiceCollection services, IConfiguration configuration)
		{
			services.AddScoped<AppDbContext>();
			services.AddScoped<IUnitOfWork, UnitOfWork>();
			services.AddScoped(typeof(IGenericDal<>), typeof(EfGenericRepository<>));
			services.AddScoped(typeof(IGenericService<>), typeof(GenericManager<>));
			services.AddScoped<IUserService, UserManager>();
			services.AddScoped<IUserDal, EfUserRepository>();
			services.AddSingleton<ILogService>(provider =>
			{
				var config = provider.GetRequiredService<IOptions<LogConfigurationDto>>();
				var logger = new AppManager(config);
				logger.Configure();
				return logger;
			});
			services.AddSingleton<IAesCryptoService, AesCryptoService>();
			services.AddSingleton<ISha256CryptoService,Sha256CryptoService>();
			services.AddScoped<IProjectService, ProjectManager>();
			services.AddScoped<IProjectDal, EfProjectRepository>();
			services.AddScoped<IActivityService, ActivityManager>();
			services.AddScoped<IActivityDal, EfActivityRepository>();
			services.AddScoped<IAnnouncementService, AnnouncementManager>();
			services.AddScoped<IAnnouncementDal, EfAnnouncementRepository>();
			services.AddScoped<IEducationService, EducationManager>();
			services.AddScoped<IEducationDal, EfEducationRepository>();
		}
	}
}
