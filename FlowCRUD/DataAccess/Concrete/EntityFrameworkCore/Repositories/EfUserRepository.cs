using DataAccess.Concrete.EntityFrameworkCore.Context;
using DataAccess.Interface;
using Entities.Concrete;

namespace DataAccess.Concrete.EntityFrameworkCore.Repositories
{
	public class EfUserRepository : EfGenericRepository<TUser>, IUserDal
	{
		private readonly AppDbContext _context;
		public EfUserRepository(AppDbContext context) : base(context)
		{
			_context = context;
		}
	}
}
