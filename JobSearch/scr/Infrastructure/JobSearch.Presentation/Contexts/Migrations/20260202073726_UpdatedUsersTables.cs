using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace JobSearch.Persistence.Contexts.Migrations
{
    /// <inheritdoc />
    public partial class UpdatedUsersTables : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "Headline",
                table: "CandidateUsers",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Headline",
                table: "CandidateUsers");
        }
    }
}
