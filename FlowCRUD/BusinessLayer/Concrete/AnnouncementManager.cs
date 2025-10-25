using BusinessLayer.Interfaces;
using DataAccess.Interface;
using Entities.Concrete;

namespace BusinessLayer.Concrete
{
	public class AnnouncementManager : GenericManager<TAnnouncement>, IAnnouncementService
	{
		private readonly IGenericDal<TAnnouncement> _genericDal;
		public AnnouncementManager(IGenericDal<TAnnouncement> genericDal) : base(genericDal)
		{
			_genericDal = genericDal;
		}
	}
}
