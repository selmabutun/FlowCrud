using Entities.Concrete;
using Microsoft.EntityFrameworkCore;
using DbContext = Microsoft.EntityFrameworkCore.DbContext;

namespace DataAccess.Concrete.EntityFrameworkCore.Context
{
	public class AppDbContext : DbContext
	{
		protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
		{
			optionsBuilder.UseSqlServer("Server=SELMABUTUN\\SQLEXPRESS;Database=FLOW_CRUD;Trusted_Connection=True;TrustServerCertificate=True;");
		}
		protected override void OnModelCreating(ModelBuilder modelBuilder)
		{
		}

		public DbSet<TUser> t_user { get; set; }
		public DbSet<TProject> t_project { get; set; }
		public DbSet<TActivity> t_activity { get; set; }
		public DbSet<TAnnouncement> t_announcement { get; set; }
		public DbSet<TEducation> t_education { get; set; }
	}
}
