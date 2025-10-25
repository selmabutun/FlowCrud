using BusinessLayer.Interfaces;
using DataAccess.Interface;
using Entities.Concrete;

namespace BusinessLayer.Concrete
{
	public class ProjectManager : GenericManager<TProject>, IProjectService
	{
		private readonly IGenericDal<TProject> _genericDal;
		public ProjectManager(IGenericDal<TProject> genericDal) : base(genericDal)
		{
			_genericDal = genericDal;
		}
	}
}
