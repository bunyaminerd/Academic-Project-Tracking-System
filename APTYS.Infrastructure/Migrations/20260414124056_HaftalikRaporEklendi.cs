using System;
using Microsoft.EntityFrameworkCore.Migrations;
using Npgsql.EntityFrameworkCore.PostgreSQL.Metadata;

#nullable disable

namespace APTYS.Infrastructure.Migrations
{
    /// <inheritdoc />
    public partial class HaftalikRaporEklendi : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "HaftalikRaporlar",
                columns: table => new
                {
                    Id = table.Column<int>(type: "integer", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    HaftaNo = table.Column<int>(type: "integer", nullable: false),
                    Baslik = table.Column<string>(type: "text", nullable: false),
                    Icerik = table.Column<string>(type: "text", nullable: false),
                    Tamamlandi = table.Column<bool>(type: "boolean", nullable: false),
                    RaporTarihi = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    OlusturulmaTarihi = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    GuncellemeTarihi = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    OgrenciId = table.Column<string>(type: "text", nullable: false),
                    BasvuruId = table.Column<int>(type: "integer", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_HaftalikRaporlar", x => x.Id);
                    table.ForeignKey(
                        name: "FK_HaftalikRaporlar_Kullanicilar_OgrenciId",
                        column: x => x.OgrenciId,
                        principalTable: "Kullanicilar",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_HaftalikRaporlar_ProjeBasvurulari_BasvuruId",
                        column: x => x.BasvuruId,
                        principalTable: "ProjeBasvurulari",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_HaftalikRaporlar_BasvuruId",
                table: "HaftalikRaporlar",
                column: "BasvuruId");

            migrationBuilder.CreateIndex(
                name: "IX_HaftalikRaporlar_OgrenciId_HaftaNo",
                table: "HaftalikRaporlar",
                columns: new[] { "OgrenciId", "HaftaNo" },
                unique: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "HaftalikRaporlar");
        }
    }
}
