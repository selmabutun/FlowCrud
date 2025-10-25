using DataAccess.Concrete.EntityFrameworkCore.Context;
using DataAccess.Interface;
using Entities.Concrete;

namespace DataAccess.Concrete.EntityFrameworkCore.Repositories
{
	public class EfEducationRepository : EfGenericRepository<TEducation>, IEducationDal
	{
		private readonly AppDbContext _context;
		public EfEducationRepository(AppDbContext context) : base(context)
		{
			_context = context;
		}
	}
}
