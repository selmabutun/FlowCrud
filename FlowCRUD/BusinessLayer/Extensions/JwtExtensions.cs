using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.IdentityModel.Tokens;
using System.Text;
using static ModelDTO.JWT.JwtDto;

namespace BusinessLayer.Extensions
{
	public static class JwtExtensions
	{
		public static void AddJwt(this IServiceCollection sc, IConfiguration configuration)
		{
			var jwtSettings = configuration.GetSection("JwtSettings").Get<JwtSettings>();
			sc.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
				.AddJwtBearer(options =>
				{
					options.TokenValidationParameters = new TokenValidationParameters
					{
						ValidateIssuer = true,
						ValidateAudience = true,
						ValidateLifetime = true,
						ValidateIssuerSigningKey = true,
						ValidIssuer = jwtSettings.Issuer,
						ValidAudience = jwtSettings.Audience,
						IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwtSettings.SecretKey))
					};
				});
		}
	}
}
