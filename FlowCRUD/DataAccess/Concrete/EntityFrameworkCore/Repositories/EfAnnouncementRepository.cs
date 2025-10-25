using DataAccess.Concrete.EntityFrameworkCore.Context;
using DataAccess.Interface;
using Entities.Concrete;

namespace DataAccess.Concrete.EntityFrameworkCore.Repositories
{
	public class EfAnnouncementRepository : EfGenericRepository<TAnnouncement>, IAnnouncementDal
	{
		private readonly AppDbContext _context;
		public EfAnnouncementRepository(AppDbContext context) : base(context)
		{
			_context = context;
		}
	}
}
