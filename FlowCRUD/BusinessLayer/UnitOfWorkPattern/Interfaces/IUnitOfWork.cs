using BusinessLayer.Interfaces;

namespace BusinessLayer.UnitOfWorkPattern.Interfaces
{
	public interface IUnitOfWork : IDisposable
	{
		public IUserService _userService { get; }
		public IProjectService _projectService { get; }
		public IActivityService _activityService { get; }
		public IAnnouncementService _announcementService { get; }
		public IEducationService _educationService { get; }
		Task<bool> Save();
	}
	
}
