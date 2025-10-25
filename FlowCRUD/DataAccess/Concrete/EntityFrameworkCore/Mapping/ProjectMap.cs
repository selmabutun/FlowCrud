using Entities.Concrete;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Microsoft.EntityFrameworkCore.Storage.ValueConversion;

namespace DataAccess.Concrete.EntityFrameworkCore.Mapping
{
	public class ProjectMap : IEntityTypeConfiguration<TProject>
	{
		public void Configure(EntityTypeBuilder<TProject> builder)
		{
			builder.Property(I => I.ProjectName).HasConversion(
			new ValueConverter<string, string>(v => v.Trim(), v => v.Trim()));

			builder.Property(I => I.ProjectGroup).HasConversion(
			new ValueConverter<string, string>(v => v.Trim(), v => v.Trim()));

			builder.Property(I => I.ProjectUsers).HasConversion(
			new ValueConverter<string, string>(v => v.Trim(), v => v.Trim()));
		}
	}
} 
 