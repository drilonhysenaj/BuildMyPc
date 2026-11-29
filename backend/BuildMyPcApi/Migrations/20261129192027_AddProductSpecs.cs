using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace BuildMyPcApi.Migrations
{
    /// <inheritdoc />
    public partial class AddProductSpecs : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "FormFactor",
                table: "Products",
                type: "nvarchar(10)",
                maxLength: 10,
                nullable: true);

            migrationBuilder.AddColumn<int>(
                name: "HeightMm",
                table: "Products",
                type: "int",
                nullable: true);

            migrationBuilder.AddColumn<int>(
                name: "LengthMm",
                table: "Products",
                type: "int",
                nullable: true);

            migrationBuilder.AddColumn<int>(
                name: "MemorySlots",
                table: "Products",
                type: "int",
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "MemoryType",
                table: "Products",
                type: "nvarchar(10)",
                maxLength: 10,
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "Socket",
                table: "Products",
                type: "nvarchar(100)",
                maxLength: 100,
                nullable: true);

            migrationBuilder.AddColumn<int>(
                name: "Wattage",
                table: "Products",
                type: "int",
                nullable: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "FormFactor",
                table: "Products");

            migrationBuilder.DropColumn(
                name: "HeightMm",
                table: "Products");

            migrationBuilder.DropColumn(
                name: "LengthMm",
                table: "Products");

            migrationBuilder.DropColumn(
                name: "MemorySlots",
                table: "Products");

            migrationBuilder.DropColumn(
                name: "MemoryType",
                table: "Products");

            migrationBuilder.DropColumn(
                name: "Socket",
                table: "Products");

            migrationBuilder.DropColumn(
                name: "Wattage",
                table: "Products");
        }
    }
}
