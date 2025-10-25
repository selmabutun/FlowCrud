using Entities.Concrete;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Microsoft.EntityFrameworkCore.Storage.ValueConversion;

namespace DataAccess.Concrete.EntityFrameworkCore.Mapping
{
	public class UserMap : IEntityTypeConfiguration<TUser>
	{
		public void Configure(EntityTypeBuilder<TUser> builder)
		{
			builder.Property(I => I.Username).HasConversion(
				new ValueConverter<string, string>(v => v.Trim(), v => v.Trim()));

			builder.Property(I => I.Password).HasConversion(
				new ValueConverter<string, string>(v => v.Trim(), v => v.Trim()));
			builder.Property(I => I.Type).HasConversion(
				new ValueConverter<string, string>(v => v.Trim(), v => v.Trim()));

		}
	}
}
