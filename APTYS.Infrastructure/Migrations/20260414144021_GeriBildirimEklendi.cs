using System;
using Microsoft.EntityFrameworkCore.Migrations;
using Npgsql.EntityFrameworkCore.PostgreSQL.Metadata;

#nullable disable

namespace APTYS.Infrastructure.Migrations
{
    /// <inheritdoc />
    public partial class GeriBildirimEklendi : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "DanismanGeriBildirimleri",
                columns: table => new
                {
                    Id = table.Column<int>(type: "integer", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    Not = table.Column<string>(type: "text", nullable: false),
                    Durum = table.Column<int>(type: "integer", nullable: false),
                    OlusturulmaTarihi = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    GuncellemeTarihi = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    DanismanId = table.Column<string>(type: "text", nullable: false),
                    OgrenciId = table.Column<string>(type: "text", nullable: false),
                    RaporId = table.Column<int>(type: "integer", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_DanismanGeriBildirimleri", x => x.Id);
                    table.ForeignKey(
                        name: "FK_DanismanGeriBildirimleri_HaftalikRaporlar_RaporId",
                        column: x => x.RaporId,
                        principalTable: "HaftalikRaporlar",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_DanismanGeriBildirimleri_Kullanicilar_DanismanId",
                        column: x => x.DanismanId,
                        principalTable: "Kullanicilar",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_DanismanGeriBildirimleri_Kullanicilar_OgrenciId",
                        column: x => x.OgrenciId,
                        principalTable: "Kullanicilar",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateIndex(
                name: "IX_DanismanGeriBildirimleri_DanismanId",
                table: "DanismanGeriBildirimleri",
                column: "DanismanId");

            migrationBuilder.CreateIndex(
                name: "IX_DanismanGeriBildirimleri_OgrenciId",
                table: "DanismanGeriBildirimleri",
                column: "OgrenciId");

            migrationBuilder.CreateIndex(
                name: "IX_DanismanGeriBildirimleri_RaporId",
                table: "DanismanGeriBildirimleri",
                column: "RaporId",
                unique: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "DanismanGeriBildirimleri");
        }
    }
}
