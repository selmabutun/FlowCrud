using System.Linq.Expressions;
using System.Runtime.InteropServices;

namespace BusinessLayer.Interfaces
{
	public interface IGenericService<TEntity> where TEntity : class, new()
	{
		Task<List<TEntity>> GetAllAsync();
		Task<TEntity> FindByIdAsync(int id);
		Task AddAsync(TEntity entity);
		Task AddRangeAsync(List<TEntity> entities);
		Task UpdateAsync(TEntity entity);
		Task RemoveAsync(TEntity entity);
		Task RemoveRangeAsync(List<TEntity> entity);
		Task<TEntity> GetAsync(Expression<Func<TEntity, bool>> filter);
		Task<List<TEntity>> GetAllAsync(Expression<Func<TEntity, bool>> filter);
	}
}
