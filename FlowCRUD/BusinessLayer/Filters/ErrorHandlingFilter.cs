using log4net;
using Microsoft.AspNetCore.Mvc.Filters;

namespace BusinessLayer.Filters
{
    public class ErrorHandlingFilter : ExceptionFilterAttribute
    {
        private readonly ILog _log;

        public ErrorHandlingFilter()
        {
            _log = LogManager.GetLogger(GetType());
        }

        public override void OnException(ExceptionContext context)
        {
            context.ExceptionHandled = true;
            _log.Error(context.Exception);
        }
    }
}
