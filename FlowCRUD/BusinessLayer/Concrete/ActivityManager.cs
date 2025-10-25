using BusinessLayer.Interfaces;
using DataAccess.Interface;
using Entities.Concrete;

namespace BusinessLayer.Concrete
{
	public class ActivityManager : GenericManager<TActivity>, IActivityService
	{
		private readonly IGenericDal<TActivity> _genericDal;
		public ActivityManager(IGenericDal<TActivity> genericDal) : base(genericDal)
		{
			_genericDal = genericDal;
		}
	}
}
