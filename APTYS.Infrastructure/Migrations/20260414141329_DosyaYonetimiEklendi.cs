using System;
using Microsoft.EntityFrameworkCore.Migrations;
using Npgsql.EntityFrameworkCore.PostgreSQL.Metadata;

#nullable disable

namespace APTYS.Infrastructure.Migrations
{
    /// <inheritdoc />
    public partial class DosyaYonetimiEklendi : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "ProjeDosyalari",
                columns: table => new
                {
                    Id = table.Column<int>(type: "integer", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    DosyaAdi = table.Column<string>(type: "text", nullable: false),
                    OrijinalAd = table.Column<string>(type: "text", nullable: false),
                    DosyaYolu = table.Column<string>(type: "text", nullable: false),
                    DosyaBoyutu = table.Column<long>(type: "bigint", nullable: false),
                    DosyaTuru = table.Column<string>(type: "text", nullable: false),
                    YuklemeTarihi = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    OgrenciId = table.Column<string>(type: "text", nullable: false),
                    BasvuruId = table.Column<int>(type: "integer", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_ProjeDosyalari", x => x.Id);
                    table.ForeignKey(
                        name: "FK_ProjeDosyalari_Kullanicilar_OgrenciId",
                        column: x => x.OgrenciId,
                        principalTable: "Kullanicilar",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_ProjeDosyalari_ProjeBasvurulari_BasvuruId",
                        column: x => x.BasvuruId,
                        principalTable: "ProjeBasvurulari",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_ProjeDosyalari_BasvuruId",
                table: "ProjeDosyalari",
                column: "BasvuruId");

            migrationBuilder.CreateIndex(
                name: "IX_ProjeDosyalari_OgrenciId",
                table: "ProjeDosyalari",
                column: "OgrenciId");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "ProjeDosyalari");
        }
    }
}
