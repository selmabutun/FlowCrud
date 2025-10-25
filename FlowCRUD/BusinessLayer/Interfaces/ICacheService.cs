namespace BusinessLayer.Interfaces
{
	public interface ICacheService
	{
		Task<string> GetAsync(string key);
		Task<bool> SetAsync(string key, string value);
		Task Delete(string key);
	}
}
