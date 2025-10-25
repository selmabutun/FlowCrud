using System.ComponentModel.DataAnnotations;

namespace ModelDTO.User
{
	public class UserDto : BaseDto
	{
		public string Username { get; set; }
		public string Password { get; set; }
		public string? Type { get; set; }
		public int? Active { get; set; }
		public DateTime? LastLoginDate { get; set; }
		public int? FailedLoginAttempt { get; set; }
		public DateTime? PasswordLastChanged { get; set; }
		public string? Email { get; set; }
	}
}
