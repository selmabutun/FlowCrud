using BusinessLayer.Interfaces;
using DataAccess.Interface;
using System.Linq.Expressions;

namespace BusinessLayer.Concrete
{
	public class GenericManager<TEntity> : IGenericService<TEntity> where TEntity : class, new()
	{
		private readonly IGenericDal<TEntity> _genericDal;
		public GenericManager(IGenericDal<TEntity> genericDal)
		{
			_genericDal = genericDal;
		}
		public async Task AddAsync(TEntity entity)
		{
			await _genericDal.AddAsync(entity);
		}

		public async Task AddRangeAsync(List<TEntity> entities)
		{
			await _genericDal.AddRangeAsync(entities);
		}

		public async Task<TEntity> FindByIdAsync(int id)
		{
			return await _genericDal.FindByIdAsync(id);
		}

		public async Task<List<TEntity>> GetAllAsync()
		{
			return await _genericDal.GetAllAsync();
		}

		public async Task<List<TEntity>> GetAllAsync(Expression<Func<TEntity, bool>> filter)
		{
		    return await _genericDal.GetAllAsync();
		}

		public async Task<TEntity> GetAsync(Expression<Func<TEntity, bool>> filter)
		{
			return await _genericDal.GetAsync(filter);
		}

		public async Task RemoveAsync(TEntity entity)
		{
			await _genericDal.RemoveAsync(entity);
		}

		public async Task RemoveRangeAsync(List<TEntity> entity)
		{
			await _genericDal.RemoveAllAsync(entity);
		}

		public async Task UpdateAsync(TEntity entity)
		{
			await _genericDal.UpdateAsync(entity);
		}
	}
}
