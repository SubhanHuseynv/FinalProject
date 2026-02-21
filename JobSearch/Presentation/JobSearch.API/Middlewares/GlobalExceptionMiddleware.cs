using System.Net;
using System.Net.Mime;
using System.Text.Json;
using System.Text.Json.Serialization;

namespace JobSearch.API.Middlewares
{
    public class GlobalExceptionMiddleware
    {
        RequestDelegate _next;
        private readonly ILogger<GlobalExceptionMiddleware> _logger;

        public GlobalExceptionMiddleware(RequestDelegate next,ILogger<GlobalExceptionMiddleware> logger)
        {
            _next = next;
            _logger = logger;
        }

        public async Task InvokeAsync(HttpContext context)
        {
            try
            {
                await _next(context);
            }
            catch(Exception e)
            {
                _logger.LogError(e,"ErrorMiddleware : Error");
                    await HandlerExceptionAsync(context, e);
            }
            
        }

        private static Task HandlerExceptionAsync(HttpContext context,Exception e)
        {
            context.Response.ContentType = MediaTypeNames.Application.Json;
            context.Response.StatusCode = (int)HttpStatusCode.InternalServerError;

             var response = new
            {
                StatusCodes = context.Response.StatusCode,
                Messages = e.Message
            };

            return context.Response.WriteAsync(JsonSerializer.Serialize(response));
        }

    }
}
