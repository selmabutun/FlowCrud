
using BusinessLayer.Interfaces;
using BusinessLayer.UnitOfWorkPattern.Interfaces;
using DataAccess.Concrete.EntityFrameworkCore.Context;
using Microsoft.EntityFrameworkCore;
using System.Data;


namespace BusinessLayer.UnitOfWorkPattern.Concrete
{
	public class UnitOfWork : IUnitOfWork
	{
		private readonly AppDbContext _context;
		private bool disposed = false;
		public IUserService _userService { get; }
		public IProjectService _projectService { get; }
		public IActivityService _activityService { get; }
		public IAnnouncementService _announcementService { get; }
		public IEducationService _educationService { get; }
		public UnitOfWork(AppDbContext context, IUserService userService, IProjectService projectService, IActivityService activityService,IAnnouncementService announcementService,IEducationService educationService)
		{
			_context = context;
			_userService = userService;
			_projectService = projectService;
			_activityService = activityService;
			_announcementService = announcementService;
			_educationService = educationService;
		}

		public async Task<bool> Save()
		{
			try
			{
				using (var transaction = _context.Database.BeginTransaction())
				{
					try
					{
						await _context.SaveChangesAsync();
						transaction.Commit();
						return true;
					}
					catch
					{
						transaction.Rollback();
						return false;
					}
				}
			}
			catch (Exception ex)
			{

				return false;
			}
		}
		protected virtual void Dispose(bool disposing)
		{
			if (!disposed && disposing)
			{
				_context.Dispose();

			}
			disposed= true;
		}
		public void Dispose()
		{
			Dispose(true);
			GC.SuppressFinalize(this);
		}
	}
}
