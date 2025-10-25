namespace Entities.Concrete
{
	public class TActivity:BaseEntity
	{
		public  string? Name { get; set; }
		public DateTime? Date { get; set; }
		public string? Place { get; set; }
		public string? ImageUrl { get; set; }
	}
}
