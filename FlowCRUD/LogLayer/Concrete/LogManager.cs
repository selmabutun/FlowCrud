using log4net.Appender;
using log4net.Config;
using log4net.Core;
using log4net.Layout;
using log4net.Repository.Hierarchy;
using LogLayer.Interfaces;
using Microsoft.Extensions.Options;
using ModelDTO.Cache;

namespace LogLayer.Concrete
{
	public class AppManager : ILogService
	{
		private readonly IOptions<LogConfigurationDto> _config;

		public AppManager(IOptions<LogConfigurationDto> config)
		{
			_config = config;
		}

		public void Configure()
		{
			string date = DateTime.Now.ToShortDateString().Replace(":", "-").Replace("/", "-");
			Hierarchy hierarchy = (Hierarchy)log4net.LogManager.GetRepository();

			PatternLayout patternLayout = new PatternLayout();
			patternLayout.ConversionPattern = _config.Value.Pattern;
			patternLayout.ActivateOptions();

			RollingFileAppender roller = new RollingFileAppender();
			roller.AppendToFile = true;
			roller.File = _config.Value.Path + @"\" + date + "_log.txt";
			roller.Layout = patternLayout;
			roller.MaxSizeRollBackups = _config.Value.MaxSizeRollBackups;
			roller.MaximumFileSize = _config.Value.MaximumFileSize;
			roller.RollingStyle = RollingFileAppender.RollingMode.Size;
			roller.StaticLogFileName = true;
			roller.ActivateOptions();
			hierarchy.Root.AddAppender(roller);

			MemoryAppender memory = new MemoryAppender();
			memory.ActivateOptions();
			hierarchy.Root.AddAppender(memory);
			hierarchy.Root.Level = Level.Error;
			hierarchy.Configured = true;
			BasicConfigurator.Configure(hierarchy);
		}

		public void LogInfo(string message)
		{
			var logger = log4net.LogManager.GetLogger(System.Reflection.MethodBase.GetCurrentMethod()?.DeclaringType);
			logger.Info(message);
		}

		public void LogError(string message, Exception ex)
		{
			var logger = log4net.LogManager.GetLogger(System.Reflection.MethodBase.GetCurrentMethod()?.DeclaringType);
			logger.Error(message, ex);
		}
	}
}