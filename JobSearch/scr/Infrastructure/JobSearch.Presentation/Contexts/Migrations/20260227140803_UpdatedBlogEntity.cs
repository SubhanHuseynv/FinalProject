using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace JobSearch.Persistence.Contexts.Migrations
{
    /// <inheritdoc />
    public partial class UpdatedBlogEntity : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "Link",
                table: "Blogs",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Link",
                table: "Blogs");
        }
    }
}
