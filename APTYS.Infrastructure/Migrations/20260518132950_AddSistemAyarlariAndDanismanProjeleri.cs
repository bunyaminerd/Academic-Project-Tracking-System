using Microsoft.EntityFrameworkCore.Migrations;
using Npgsql.EntityFrameworkCore.PostgreSQL.Metadata;

#nullable disable

namespace APTYS.Infrastructure.Migrations
{
    /// <inheritdoc />
    public partial class AddSistemAyarlariAndDanismanProjeleri : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<int>(
                name: "DanismanProjeKonusuId",
                table: "ProjeBasvurulari",
                type: "integer",
                nullable: true);

            migrationBuilder.AddColumn<int>(
                name: "TercihSirasi",
                table: "ProjeBasvurulari",
                type: "integer",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.CreateTable(
                name: "DanismanProjeKonulari",
                columns: table => new
                {
                    Id = table.Column<int>(type: "integer", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    Baslik = table.Column<string>(type: "text", nullable: false),
                    Aciklama = table.Column<string>(type: "text", nullable: false),
                    AktifMi = table.Column<bool>(type: "boolean", nullable: false),
                    DanismanId = table.Column<string>(type: "text", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_DanismanProjeKonulari", x => x.Id);
                    table.ForeignKey(
                        name: "FK_DanismanProjeKonulari_Kullanicilar_DanismanId",
                        column: x => x.DanismanId,
                        principalTable: "Kullanicilar",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateTable(
                name: "SistemAyarlari",
                columns: table => new
                {
                    Id = table.Column<int>(type: "integer", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    Anahtar = table.Column<string>(type: "text", nullable: false),
                    Deger = table.Column<string>(type: "text", nullable: false),
                    Aciklama = table.Column<string>(type: "text", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_SistemAyarlari", x => x.Id);
                });

            migrationBuilder.CreateIndex(
                name: "IX_ProjeBasvurulari_DanismanProjeKonusuId",
                table: "ProjeBasvurulari",
                column: "DanismanProjeKonusuId");

            migrationBuilder.CreateIndex(
                name: "IX_DanismanProjeKonulari_DanismanId",
                table: "DanismanProjeKonulari",
                column: "DanismanId");

            migrationBuilder.CreateIndex(
                name: "IX_SistemAyarlari_Anahtar",
                table: "SistemAyarlari",
                column: "Anahtar",
                unique: true);

            migrationBuilder.AddForeignKey(
                name: "FK_ProjeBasvurulari_DanismanProjeKonulari_DanismanProjeKonusuId",
                table: "ProjeBasvurulari",
                column: "DanismanProjeKonusuId",
                principalTable: "DanismanProjeKonulari",
                principalColumn: "Id",
                onDelete: ReferentialAction.SetNull);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_ProjeBasvurulari_DanismanProjeKonulari_DanismanProjeKonusuId",
                table: "ProjeBasvurulari");

            migrationBuilder.DropTable(
                name: "DanismanProjeKonulari");

            migrationBuilder.DropTable(
                name: "SistemAyarlari");

            migrationBuilder.DropIndex(
                name: "IX_ProjeBasvurulari_DanismanProjeKonusuId",
                table: "ProjeBasvurulari");

            migrationBuilder.DropColumn(
                name: "DanismanProjeKonusuId",
                table: "ProjeBasvurulari");

            migrationBuilder.DropColumn(
                name: "TercihSirasi",
                table: "ProjeBasvurulari");
        }
    }
}
