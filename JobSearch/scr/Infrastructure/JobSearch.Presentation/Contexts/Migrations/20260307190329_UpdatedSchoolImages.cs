using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace JobSearch.Persistence.Contexts.Migrations
{
    /// <inheritdoc />
    public partial class UpdatedSchoolImages : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "PublicId",
                table: "School",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "SecureUrl",
                table: "School",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "PublicId",
                table: "School");

            migrationBuilder.DropColumn(
                name: "SecureUrl",
                table: "School");
        }
    }
}
