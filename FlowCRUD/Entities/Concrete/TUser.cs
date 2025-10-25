using System.ComponentModel.DataAnnotations;

namespace Entities.Concrete
{
	public class TUser : BaseEntity
	{
		[MaxLength(255)]
		public string Username { get; set; }
		public string Password { get; set; }
		[MaxLength(60)]
		public string? Type { get; set; }
		public int? Active { get; set; }
		public DateTime? LastLoginDate { get; set; }
		public int? FailedLoginAttempt { get; set; }
		public DateTime? PasswordLastChanged { get; set; }
		public string? Email { get; set; }
	}
}
