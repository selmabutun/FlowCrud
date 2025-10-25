using System.Diagnostics;
using System.Net;

namespace ModelDTO.Result
{
	[Serializable]
	[DebuggerStepThrough]
	public class ResultDto<T>
	{
		public ResultDto() : this(false)
		{

		}

		public ResultDto(bool _isSuccess)
		{
			IsSuccess = _isSuccess;
		}

		public bool IsSuccess { get; set; }
		public T? Result { get; set; }
		public string ErrorMessage { get; set; }
		public string UserMessage { get; set; }
		public HttpStatusCode StatusCode { get; set; }

	}
}