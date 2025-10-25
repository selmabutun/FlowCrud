using System.ComponentModel.DataAnnotations;

namespace Entities.Concrete
{
	public abstract class BaseEntity
	{
		[Key]
		public int Id { get; set; }
		public virtual Guid UId { get; set; }
		public virtual DateTime? CreatedAt { get; set; }
		public virtual int? CreatedBy { get; set; }
		public virtual DateTime? LastModifiedAt { get; set; }
		public virtual int? LastModifiedBy { get; set; }
		public virtual int Status { get; set; } 

	}
}
