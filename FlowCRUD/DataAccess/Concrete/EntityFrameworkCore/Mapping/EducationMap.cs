using Entities.Concrete;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Microsoft.EntityFrameworkCore.Storage.ValueConversion;

namespace DataAccess.Concrete.EntityFrameworkCore.Mapping
{
	public class EducationMap : IEntityTypeConfiguration<TEducation>
	{
		public void Configure(EntityTypeBuilder<TEducation> builder)
		{
			builder.Property(I => I.Name).HasConversion(
				new ValueConverter<string, string>(v => v.Trim(), v => v.Trim()));
			builder.Property(I => I.Category).HasConversion(
		new ValueConverter<string, string>(v => v.Trim(), v => v.Trim()));
			builder.Property(I => I.Username).HasConversion(
					new ValueConverter<string, string>(v => v.Trim(), v => v.Trim()));
		}
	}
}
