using System;
using Microsoft.EntityFrameworkCore.Migrations;
using Npgsql.EntityFrameworkCore.PostgreSQL.Metadata;

#nullable disable

namespace APTYS.Infrastructure.Migrations
{
    /// <inheritdoc />
    public partial class DogrudanMesajEklendi : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "DogrudanMesajlar",
                columns: table => new
                {
                    Id = table.Column<int>(type: "integer", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    GonderenId = table.Column<string>(type: "text", nullable: false),
                    AliciId = table.Column<string>(type: "text", nullable: false),
                    BasvuruId = table.Column<int>(type: "integer", nullable: false),
                    Icerik = table.Column<string>(type: "text", nullable: false),
                    OlusturulmaTarihi = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    Okundu = table.Column<bool>(type: "boolean", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_DogrudanMesajlar", x => x.Id);
                    table.ForeignKey(
                        name: "FK_DogrudanMesajlar_Kullanicilar_AliciId",
                        column: x => x.AliciId,
                        principalTable: "Kullanicilar",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_DogrudanMesajlar_Kullanicilar_GonderenId",
                        column: x => x.GonderenId,
                        principalTable: "Kullanicilar",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_DogrudanMesajlar_ProjeBasvurulari_BasvuruId",
                        column: x => x.BasvuruId,
                        principalTable: "ProjeBasvurulari",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_DogrudanMesajlar_AliciId_Okundu",
                table: "DogrudanMesajlar",
                columns: new[] { "AliciId", "Okundu" });

            migrationBuilder.CreateIndex(
                name: "IX_DogrudanMesajlar_BasvuruId",
                table: "DogrudanMesajlar",
                column: "BasvuruId");

            migrationBuilder.CreateIndex(
                name: "IX_DogrudanMesajlar_GonderenId_AliciId_OlusturulmaTarihi",
                table: "DogrudanMesajlar",
                columns: new[] { "GonderenId", "AliciId", "OlusturulmaTarihi" });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "DogrudanMesajlar");
        }
    }
}
