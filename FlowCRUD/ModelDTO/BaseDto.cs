namespace ModelDTO
{
	public class BaseDto
	{
		public int Id { get; set; }
		public virtual Guid uid { get; set; }
		public virtual DateTime? CreatedAt { get; set; }
		public virtual int? CreatedBy { get; set; }
		public virtual DateTime? LastModifiedAt { get; set; }
		public virtual int? LastModifiedBy { get; set; }
		public virtual int Status { get; set; }
	}
}
