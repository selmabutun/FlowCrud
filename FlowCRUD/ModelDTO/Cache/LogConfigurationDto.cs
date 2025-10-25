namespace ModelDTO.Cache
{
	public class LogConfigurationDto
	{
		public string Path { get; set; }
		public string Pattern { get; set; }
		public int MaxSizeRollBackups { get; set; }
		public string MaximumFileSize { get; set; }
	}
}
