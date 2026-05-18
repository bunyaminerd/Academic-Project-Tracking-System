using System;
using Microsoft.EntityFrameworkCore.Migrations;
using Npgsql.EntityFrameworkCore.PostgreSQL.Metadata;

#nullable disable

namespace APTYS.Infrastructure.Migrations
{
    /// <inheritdoc />
    public partial class RaporTalebiEklendi : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "RaporTalepleri",
                columns: table => new
                {
                    Id = table.Column<int>(type: "integer", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    Mesaj = table.Column<string>(type: "text", nullable: true),
                    HaftaNo = table.Column<int>(type: "integer", nullable: true),
                    Durum = table.Column<int>(type: "integer", nullable: false),
                    OlusturulmaTarihi = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    KarsilanmaTarihi = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    DanismanId = table.Column<string>(type: "text", nullable: false),
                    OgrenciId = table.Column<string>(type: "text", nullable: false),
                    BasvuruId = table.Column<int>(type: "integer", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_RaporTalepleri", x => x.Id);
                    table.ForeignKey(
                        name: "FK_RaporTalepleri_Kullanicilar_DanismanId",
                        column: x => x.DanismanId,
                        principalTable: "Kullanicilar",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_RaporTalepleri_Kullanicilar_OgrenciId",
                        column: x => x.OgrenciId,
                        principalTable: "Kullanicilar",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_RaporTalepleri_ProjeBasvurulari_BasvuruId",
                        column: x => x.BasvuruId,
                        principalTable: "ProjeBasvurulari",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_RaporTalepleri_BasvuruId",
                table: "RaporTalepleri",
                column: "BasvuruId");

            migrationBuilder.CreateIndex(
                name: "IX_RaporTalepleri_DanismanId",
                table: "RaporTalepleri",
                column: "DanismanId");

            migrationBuilder.CreateIndex(
                name: "IX_RaporTalepleri_OgrenciId",
                table: "RaporTalepleri",
                column: "OgrenciId");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "RaporTalepleri");
        }
    }
}
