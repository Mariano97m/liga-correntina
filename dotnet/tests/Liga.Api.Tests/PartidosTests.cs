
using System.Net;
using System.Net.Http.Json;
using Microsoft.AspNetCore.Mvc.Testing;
using Xunit;

namespace Liga.Api.Tests;

public class PartidosTests(WebApplicationFactory<Program> factory)
    : IClassFixture<WebApplicationFactory<Program>>
{
    [Fact]
    public async Task CA_1_actualiza_el_resultado_de_un_partido_existente()
    {
        var cliente = factory.CreateClient();

        var respuesta = await cliente.PostAsJsonAsync("/partidos", new
        {
            id = 9,
            golesLocal = 2,
            golesVisitante = 1
        });

        Assert.Equal(HttpStatusCode.OK, respuesta.StatusCode);

        var partido = await respuesta.Content.ReadFromJsonAsync<PartidoDto>();

        Assert.NotNull(partido);
        Assert.Equal(9, partido.Id);
        Assert.Equal(2, partido.GolesLocal);
        Assert.Equal(1, partido.GolesVisitante);
    }

    [Fact]
    public async Task CA_2_rechaza_partidos_inexistentes_y_goles_invalidos()
    {
        var cliente = factory.CreateClient();

        var partidoInexistente = await cliente.PostAsJsonAsync("/partidos", new
        {
            id = 999,
            golesLocal = 1,
            golesVisitante = 0
        });

        Assert.Equal(HttpStatusCode.NotFound, partidoInexistente.StatusCode);

        var golesNegativos = await cliente.PostAsJsonAsync("/partidos", new
        {
            id = 9,
            golesLocal = -1,
            golesVisitante = 0
        });

        Assert.Equal(HttpStatusCode.BadRequest, golesNegativos.StatusCode);

        var golesNulos = await cliente.PostAsJsonAsync("/partidos", new
        {
            id = 9,
            golesLocal = (int?)null,
            golesVisitante = 0
        });

        Assert.Equal(HttpStatusCode.BadRequest, golesNulos.StatusCode);

        var golesFaltantes = await cliente.PostAsJsonAsync("/partidos", new
        {
            id = 9
        });

        Assert.Equal(HttpStatusCode.BadRequest, golesFaltantes.StatusCode);
    }

    [Fact]
    public async Task CA_3_devuelve_partidos_locales_visitantes_y_pendientes()
    {
        var cliente = factory.CreateClient();

        var partidos = await cliente.GetFromJsonAsync<PartidoDto[]>(
            "/equipos/camba-cua/partidos");

        Assert.NotNull(partidos);
        Assert.Contains(partidos, p => p.Id == 1);
        Assert.Contains(partidos, p => p.Id == 6);
        Assert.Contains(partidos, p =>
            p.Id == 9 && p.GolesLocal == null && p.GolesVisitante == null);
    }

    [Fact]
    public async Task CA_4_devuelve_not_found_para_un_equipo_inexistente()
    {
        var cliente = factory.CreateClient();

        var respuesta = await cliente.GetAsync(
            "/equipos/equipo-inexistente/partidos");

        Assert.Equal(HttpStatusCode.NotFound, respuesta.StatusCode);
    }

    [Fact]
    [Trait("Category", "E2E")]
    public async Task E2E_HU_1_HU_2_actualiza_y_consulta_el_resultado_por_equipo()
    {
        var cliente = factory.CreateClient();

        var actualizacion = await cliente.PostAsJsonAsync("/partidos", new
        {
            id = 9,
            golesLocal = 4,
            golesVisitante = 2
        });

        Assert.Equal(HttpStatusCode.OK, actualizacion.StatusCode);

        var consulta = await cliente.GetAsync("/equipos/camba-cua/partidos");

        consulta.EnsureSuccessStatusCode();

        var partidos = await consulta.Content.ReadFromJsonAsync<PartidoDto[]>();

        Assert.NotNull(partidos);

        var partido = Assert.Single(partidos, p => p.Id == 9);

        Assert.Equal(4, partido.GolesLocal);
        Assert.Equal(2, partido.GolesVisitante);
    }

    private record PartidoDto(
        int Id,
        int Fecha,
        string Local,
        string Visitante,
        int? GolesLocal,
        int? GolesVisitante);
}
