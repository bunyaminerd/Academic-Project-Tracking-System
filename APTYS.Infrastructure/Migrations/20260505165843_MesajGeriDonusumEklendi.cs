using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace APTYS.Infrastructure.Migrations
{
    /// <inheritdoc />
    public partial class MesajGeriDonusumEklendi : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<bool>(
                name: "AliciSilindi",
                table: "DogrudanMesajlar",
                type: "boolean",
                nullable: false,
                defaultValue: false);

            migrationBuilder.AddColumn<DateTime>(
                name: "AliciSilinmeTarihi",
                table: "DogrudanMesajlar",
                type: "timestamp with time zone",
                nullable: true);

            migrationBuilder.AddColumn<bool>(
                name: "GonderenSilindi",
                table: "DogrudanMesajlar",
                type: "boolean",
                nullable: false,
                defaultValue: false);

            migrationBuilder.AddColumn<DateTime>(
                name: "GonderenSilinmeTarihi",
                table: "DogrudanMesajlar",
                type: "timestamp with time zone",
                nullable: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "AliciSilindi",
                table: "DogrudanMesajlar");

            migrationBuilder.DropColumn(
                name: "AliciSilinmeTarihi",
                table: "DogrudanMesajlar");

            migrationBuilder.DropColumn(
                name: "GonderenSilindi",
                table: "DogrudanMesajlar");

            migrationBuilder.DropColumn(
                name: "GonderenSilinmeTarihi",
                table: "DogrudanMesajlar");
        }
    }
}
