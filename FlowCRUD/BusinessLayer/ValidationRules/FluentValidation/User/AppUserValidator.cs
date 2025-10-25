using FluentValidation;
using ModelDTO.Enums;
using ModelDTO.User;

namespace BusinessLayer.ValidationRules.FluentValidation.User
{
	public class AppUserValidator : AbstractValidator<UserDto>
	{
		public AppUserValidator()
		{
			RuleFor(I => I.Username).NotNull().NotEmpty().WithMessage("Kullanıcı adı boş veya null olamaz!").MaximumLength(255).WithMessage("Username 255 karakterden fazla olamaz");
			RuleFor(I => I.Password).NotNull().NotEmpty().WithMessage("Şifre boş veya null olamaz!");
			RuleFor(I => I.Type).MaximumLength(60).WithMessage("Type 60 karakterden fazla olamaz").
				Must(x => x == Enums.UserType.USER.ToString() || x == Enums.UserType.WEBSERVICEUSER.ToString())
				.WithMessage($"User Tipi sadece {Enums.UserType.USER},{Enums.UserType.WEBSERVICEUSER}'dan birisi olabilir!");
		}
	}
}
