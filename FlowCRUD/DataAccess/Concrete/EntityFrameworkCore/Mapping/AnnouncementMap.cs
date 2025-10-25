using Entities.Concrete;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Microsoft.EntityFrameworkCore.Storage.ValueConversion;

namespace DataAccess.Concrete.EntityFrameworkCore.Mapping
{
	public class AnnouncementMap : IEntityTypeConfiguration<TAnnouncement>

	{
		public void Configure(EntityTypeBuilder<TAnnouncement> builder)
		{
			builder.Property(I => I.Title).HasConversion(
				new ValueConverter<string, string>(v => v.Trim(), v => v.Trim()));
			builder.Property(I => I.Description).HasConversion(
		new ValueConverter<string, string>(v => v.Trim(), v => v.Trim()));
			builder.Property(I => I.ImageUrl).HasConversion(
					new ValueConverter<string, string>(v => v.Trim(), v => v.Trim()));
		}
	}
}
