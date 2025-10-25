using DataAccess.Concrete.EntityFrameworkCore.Context;
using DataAccess.Interface;
using Microsoft.EntityFrameworkCore;
using System.Linq.Expressions;

namespace DataAccess.Concrete.EntityFrameworkCore.Repositories
{
	public class EfGenericRepository<TEntity> : IGenericDal<TEntity> where TEntity : class, new()
	{
		private readonly AppDbContext _context;
		public EfGenericRepository(AppDbContext context)
		{
			_context = context;
		}

		public async Task AddAsync(TEntity entity)
		{
			try
			{
				await _context.AddAsync(entity);
			}
			catch (Exception ex)
			{
				throw ex;
			}
		}

		public async Task AddRangeAsync(List<TEntity> entities)
		{
			try
			{
				await _context.AddRangeAsync(entities);
			}
			catch (Exception ex)
			{
				throw ex;
			}
		}

		public async Task<TEntity> FindByIdAsync(int id)
		{
			try
			{
				return await _context.FindAsync<TEntity>(id);
			}
			catch (Exception ex)
			{
				throw ex;
			}
		}

		public async Task<List<TEntity>> GetAllAsync()
		{
			try
			{
				return await _context.Set<TEntity>().ToListAsync();
			}
			catch (Exception ex)
			{
				throw ex;
			}
		}

		public async Task<List<TEntity>> GetAllAsync(Expression<Func<TEntity, bool>> filter)
		{
			try
			{
				return await _context.Set<TEntity>().Where(filter).ToListAsync();
			}
			catch (Exception ex)
			{
				throw ex;
			}
		}

		public async Task<TEntity> GetAsync(Expression<Func<TEntity, bool>> filter)
		{
			try
			{
				return await _context.Set<TEntity>().FirstOrDefaultAsync(filter);
			}
			catch (Exception ex)
			{
				throw ex;
			}
		}

		public async Task RemoveAllAsync(List<TEntity> entity)
		{
			try
			{
				foreach (var item in entity)
				{
					_context.Remove(item);
				}
			}
			catch (Exception ex)
			{
				throw ex;
			}
		}

		public async Task RemoveAsync(TEntity entity)
		{
			try
			{
				_context.Remove(entity);
			}
			catch (Exception ex)
			{
				throw ex;
			}
		}

		public async Task UpdateAsync(TEntity entity)
		{
			try
			{
				_context.Entry(entity).State = EntityState.Modified;
			}
			catch (Exception ex)
			{
				throw ex;
			}
		}
	}
}
