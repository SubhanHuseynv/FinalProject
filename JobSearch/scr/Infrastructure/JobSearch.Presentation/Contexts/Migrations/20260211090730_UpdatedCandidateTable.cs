using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace JobSearch.Persistence.Contexts.Migrations
{
    /// <inheritdoc />
    public partial class UpdatedCandidateTable : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AlterColumn<string>(
                name: "Headline",
                table: "CandidateUsers",
                type: "nvarchar(max)",
                nullable: true,
                oldClrType: typeof(string),
                oldType: "nvarchar(max)");

            migrationBuilder.AddColumn<int>(
                name: "Age",
                table: "CandidateUsers",
                type: "int",
                nullable: true);

            migrationBuilder.AddColumn<long>(
                name: "CityId",
                table: "CandidateUsers",
                type: "bigint",
                nullable: true);

            migrationBuilder.AddColumn<int>(
                name: "Gender",
                table: "CandidateUsers",
                type: "int",
                nullable: true);

            migrationBuilder.AddColumn<int>(
                name: "maxExpectedSalary",
                table: "CandidateUsers",
                type: "int",
                nullable: true);

            migrationBuilder.AddColumn<int>(
                name: "minExpectedSalary",
                table: "CandidateUsers",
                type: "int",
                nullable: true);

            migrationBuilder.CreateTable(
                name: "CandidateSkill",
                columns: table => new
                {
                    CandidateUserId = table.Column<long>(type: "bigint", nullable: false),
                    SkillId = table.Column<long>(type: "bigint", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_CandidateSkill", x => new { x.SkillId, x.CandidateUserId });
                    table.ForeignKey(
                        name: "FK_CandidateSkill_CandidateUsers_CandidateUserId",
                        column: x => x.CandidateUserId,
                        principalTable: "CandidateUsers",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_CandidateSkill_Skills_SkillId",
                        column: x => x.SkillId,
                        principalTable: "Skills",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_CandidateUsers_CityId",
                table: "CandidateUsers",
                column: "CityId");

            migrationBuilder.CreateIndex(
                name: "IX_CandidateSkill_CandidateUserId",
                table: "CandidateSkill",
                column: "CandidateUserId");

            migrationBuilder.AddForeignKey(
                name: "FK_CandidateUsers_Cities_CityId",
                table: "CandidateUsers",
                column: "CityId",
                principalTable: "Cities",
                principalColumn: "Id");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_CandidateUsers_Cities_CityId",
                table: "CandidateUsers");

            migrationBuilder.DropTable(
                name: "CandidateSkill");

            migrationBuilder.DropIndex(
                name: "IX_CandidateUsers_CityId",
                table: "CandidateUsers");

            migrationBuilder.DropColumn(
                name: "Age",
                table: "CandidateUsers");

            migrationBuilder.DropColumn(
                name: "CityId",
                table: "CandidateUsers");

            migrationBuilder.DropColumn(
                name: "Gender",
                table: "CandidateUsers");

            migrationBuilder.DropColumn(
                name: "maxExpectedSalary",
                table: "CandidateUsers");

            migrationBuilder.DropColumn(
                name: "minExpectedSalary",
                table: "CandidateUsers");

            migrationBuilder.AlterColumn<string>(
                name: "Headline",
                table: "CandidateUsers",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "",
                oldClrType: typeof(string),
                oldType: "nvarchar(max)",
                oldNullable: true);
        }
    }
}
