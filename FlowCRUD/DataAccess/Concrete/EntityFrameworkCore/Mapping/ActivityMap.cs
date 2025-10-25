using Entities.Concrete;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Microsoft.EntityFrameworkCore.Storage.ValueConversion;

namespace DataAccess.Concrete.EntityFrameworkCore.Mapping
{
	public class ActivityMap : IEntityTypeConfiguration<TActivity>
	{
		public void Configure(EntityTypeBuilder<TActivity> builder)
		{
			builder.Property(I => I.Name).HasConversion(
				new ValueConverter<string, string>(v => v.Trim(), v => v.Trim()));
			builder.Property(I => I.Place).HasConversion(
		new ValueConverter<string, string>(v => v.Trim(), v => v.Trim()));
			builder.Property(I => I.ImageUrl).HasConversion(
					new ValueConverter<string, string>(v => v.Trim(), v => v.Trim()));
		}
	}
}
