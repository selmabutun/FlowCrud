namespace ModelDTO.Enums
{
	public class Enums
	{
		public enum DataState
		{
			Archived = 0,
			Active = 1,
			Deleted = 2,
		}
		public enum LogType
		{
			Info = 1,
			Warning = 2,
			Error= 3,
			Debug = 4,
			Fatal = 5,
		}
		public enum RedisKeys
		{
			Token
		}
		public enum UserType
		{
			USER,
			WEBSERVICEUSER,
		}
		public enum Result
		{
			Success,
			Error
		}
	}
}
