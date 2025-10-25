namespace ModelDTO.JWT
{
	using Microsoft.Extensions.Options;
	using Microsoft.IdentityModel.Tokens;
	using System;
	using System.IdentityModel.Tokens.Jwt;
	using System.Security.Claims;
	using System.Text;
	using static ModelDTO.JWT.JwtDto;
	using static ModelDTO.User.UserLoginDto;

	public class JwtTokenService
	{

		private readonly JwtSettings _jwtSettings;
		private readonly SymmetricSecurityKey _signingKey;

		public JwtTokenService(IOptions<JwtSettings> jwtSettings)
		{
			_jwtSettings = jwtSettings.Value;
			_signingKey = new SymmetricSecurityKey(Encoding.ASCII.GetBytes(_jwtSettings.SecretKey));
		}

		public async Task<JwtAccessResult> GenerateJwtToken(LoginModelDto loginModel, Guid userGuid, string userId, string userType)
		{
			var tokenResult = new JwtAccessResult();
			var tokenHandler = new JwtSecurityTokenHandler();
			var tokenDescriptor = new SecurityTokenDescriptor
			{
				Subject = new ClaimsIdentity(new[]
				{
				new Claim(ClaimTypes.Name, loginModel.Username),
				new Claim(ClaimTypes.NameIdentifier, userGuid.ToString()),
				new Claim(ClaimTypes.Sid, userId),
				new Claim(ClaimTypes.Actor,userType)

			}),
				Expires = DateTime.Now.AddMinutes(_jwtSettings.AccessTokenExpirationMinutes),
				Issuer = _jwtSettings.Issuer,
				Audience = _jwtSettings.Audience,
				SigningCredentials = new SigningCredentials(_signingKey, SecurityAlgorithms.HmacSha256Signature)
			};

			var tokenCreate = tokenHandler.CreateToken(tokenDescriptor);
			var jwtToken = tokenHandler.WriteToken(tokenCreate);

			IOptions<JwtSettings> jwtSettingsOptions = Options.Create(_jwtSettings);

			var jwtTokenService = new JwtTokenService(jwtSettingsOptions);

			var principal = await jwtTokenService.ValidateJwtTokenAsync(jwtToken);


			if (principal != null && principal.Identity != null && principal.Identity.IsAuthenticated)
			{
				tokenResult = new JwtAccessResult
				{
					AccessToken = jwtToken,
					AccessTokenExpiration = tokenDescriptor.Expires.Value,
					TokenType = "Bearer",
					IsSuccess = true
				};
			}

			return tokenResult;
		}

		public async Task<ClaimsPrincipal> ValidateJwtTokenAsync(string token)
		{
			var tokenHandler = new JwtSecurityTokenHandler();
			var validationParameters = new TokenValidationParameters
			{
				ValidateIssuerSigningKey = true,
				IssuerSigningKey = _signingKey,
				ValidateIssuer = true,
				ValidIssuer = _jwtSettings.Issuer,
				ValidateAudience = true,
				ValidAudience = _jwtSettings.Audience,
				ValidateLifetime = true,
				ClockSkew = TimeSpan.FromHours(1)
			};

			var principal = tokenHandler.ValidateToken(token, validationParameters, out _);
			return principal;
		}
	}

}
