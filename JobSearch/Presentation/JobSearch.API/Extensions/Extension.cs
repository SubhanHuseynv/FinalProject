using JobSearch.API.Middlewares;

namespace JobSearch.API.Extensions
{
    internal static class Extension
    {
        public static IApplicationBuilder UseGlobalExceptionHandler(this IApplicationBuilder app)
        {
            return app.UseMiddleware<GlobalExceptionMiddleware>();
        }
    }
}
