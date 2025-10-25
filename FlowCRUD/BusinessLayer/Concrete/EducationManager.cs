using BusinessLayer.Interfaces;
using DataAccess.Interface;
using Entities.Concrete;

namespace BusinessLayer.Concrete
{
	public class EducationManager : GenericManager<TEducation>, IEducationService
	{
		private readonly IGenericDal<TEducation> _genericDal;
		public EducationManager(IGenericDal<TEducation> genericDal) : base(genericDal)
		{
			_genericDal = genericDal;
		}
	}
}
