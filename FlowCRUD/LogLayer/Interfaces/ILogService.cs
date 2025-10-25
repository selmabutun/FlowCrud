namespace LogLayer.Interfaces
{
	public interface ILogService
	{
		void Configure();
		void LogInfo(string message);
		void LogError(string message, Exception ex);
	}
}
