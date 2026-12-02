using Hangfire;
using JobSearch.API.Extensions;
using JobSearch.Application;
using JobSearch.Infrastructure;
using JobSearch.Persistence;
using Microsoft.OpenApi.Models;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(opt =>
{
    opt.SwaggerDoc("v1", new OpenApiInfo { Title = "MyAPI", Version = "v1" });
    opt.AddSecurityDefinition("Bearer", new OpenApiSecurityScheme
    {
        In = ParameterLocation.Header,
        Description = "Please enter token",
        Name = "Authorization",
        Type = SecuritySchemeType.Http,
        BearerFormat = "JWT",
        Scheme = "bearer"
    });

    opt.AddSecurityRequirement(new OpenApiSecurityRequirement
    {
        {
            new OpenApiSecurityScheme
            {
                Reference = new OpenApiReference
                {
                    Type=ReferenceType.SecurityScheme,
                    Id="Bearer"
                }
            },
            new string[]{}
        }
    });
});


builder.Services
     .AddApplicationServices(builder.Configuration)
    .AddPersistenceServices(builder.Configuration)
    .AddInfrastructureServices(builder.Configuration);


// Canlıda allowedOrigins__0=https://app.vercel.app kimi env dəyişəni ilə təyin olunur.
var allowedOrigins = (builder.Configuration.GetSection("allowedOrigins").Get<string[]>() ?? [])
    .Select(o => o.TrimEnd('/'))
    .Where(o => !string.IsNullOrWhiteSpace(o))
    .ToArray();

builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReact", policy =>
    {
        policy
            .WithOrigins(allowedOrigins)
            .AllowAnyHeader()
            .AllowAnyMethod()
            .AllowCredentials();
    });
});

var app = builder.Build();


using (var scope = app.Services.CreateAsyncScope())
{
    await app.UseDbContextInitializer(scope);
}

app.UseGlobalExceptionHandler();

app.UseHttpsRedirection();

app.UseCors("AllowReact");
app.UseAuthentication();
app.UseAuthorization();

// Admin panel (Swagger) hər mühitdə açıqdır, amma Development xaricində yalnız Admin roluna icazə verilir.
if (!app.Environment.IsDevelopment())
{
    app.UseWhen(ctx => ctx.Request.Path.StartsWithSegments("/admin"), branch => branch.Use(async (ctx, next) =>
    {
        if (ctx.User.Identity?.IsAuthenticated != true)
        {
            ctx.Response.StatusCode = StatusCodes.Status401Unauthorized;
            await ctx.Response.WriteAsync("Admin panel: please log in as Admin first.");
            return;
        }
        if (!ctx.User.IsInRole("Admin"))
        {
            ctx.Response.StatusCode = StatusCodes.Status403Forbidden;
            await ctx.Response.WriteAsync("Admin panel: Admin role required.");
            return;
        }
        await next();
    }));
}

// Swagger.BasePath: frontend proxy-si (/api) arxasında "Try it out" sorğularının düzgün ünvana getməsi üçün.
var swaggerBasePath = app.Configuration["Swagger:BasePath"] ?? "";
app.UseSwagger(c =>
{
    c.RouteTemplate = "admin/swagger/{documentName}/swagger.json";
    if (!string.IsNullOrEmpty(swaggerBasePath))
    {
        c.PreSerializeFilters.Add((doc, _) =>
            doc.Servers = new List<OpenApiServer> { new() { Url = swaggerBasePath } });
    }
});
app.UseSwaggerUI(c =>
{
    // Nisbi yol: həm birbaşa (/admin), həm də proxy (/api/admin) arxasında işləyir.
    c.SwaggerEndpoint("swagger/v1/swagger.json", "JobSearch API v1");
    c.RoutePrefix = "admin";
});

app.UseHangfire();

app.MapControllers();

app.Run();
