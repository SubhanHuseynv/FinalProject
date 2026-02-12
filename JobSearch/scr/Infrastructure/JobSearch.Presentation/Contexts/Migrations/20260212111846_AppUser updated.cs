using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace JobSearch.Persistence.Contexts.Migrations
{
    /// <inheritdoc />
    public partial class AppUserupdated : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.RenameColumn(
                name: "minExpectedSalary",
                table: "CandidateUsers",
                newName: "MinExpectedSalary");

            migrationBuilder.RenameColumn(
                name: "maxExpectedSalary",
                table: "CandidateUsers",
                newName: "MaxExpectedSalary");

            migrationBuilder.AddColumn<bool>(
                name: "IsBlocked",
                table: "AspNetUsers",
                type: "bit",
                nullable: false,
                defaultValue: false);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "IsBlocked",
                table: "AspNetUsers");

            migrationBuilder.RenameColumn(
                name: "MinExpectedSalary",
                table: "CandidateUsers",
                newName: "minExpectedSalary");

            migrationBuilder.RenameColumn(
                name: "MaxExpectedSalary",
                table: "CandidateUsers",
                newName: "maxExpectedSalary");
        }
    }
}
