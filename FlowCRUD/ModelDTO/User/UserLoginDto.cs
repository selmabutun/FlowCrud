using ModelDTO.Interfaces;

namespace ModelDTO.User
{
	public class UserLoginDto
	{
		public class AppUserLoginDto : IDto
		{
			public string Username { get; set; }
			public string Password { get; set; }
		}

		public class LoginModelDto
		{
			public string Username { get; set; }
			public string Password { get; set; }
		}

		public class AuthUserIdDto
		{
			public int UserId { get; set; }
		}

		public class AuthenticatedUserDto
		{
			public int Id { get; set; }
			public string Username { get; set; }
			public string UserType { get; set; }
			//public List<RoleDto>? Roles { get; set; }
		}
	}

}
