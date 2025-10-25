using DataAccess.Concrete.EntityFrameworkCore.Context;
using DataAccess.Interface;
using Entities.Concrete;

namespace DataAccess.Concrete.EntityFrameworkCore.Repositories
{
	public class EfActivityRepository : EfGenericRepository<TActivity>, IActivityDal
	{
		private readonly AppDbContext _context;
		public EfActivityRepository(AppDbContext context) : base(context)
		{
			_context = context;
		}
	}
}
