using BuildMyPcApi.Models.Dtos.Builds;
using BuildMyPcApi.Models.Enums;
using BuildMyPcApi.Services.Build;
using Microsoft.AspNetCore.Mvc;

namespace BuildMyPcApi.Controllers;

[ApiController]
[Route("api/builds")]
public class BuildController(ICompatibilityService compatibilityService) : ControllerBase
{
    /// <summary>
    /// Kontrollon a përputhen pjesët e zgjedhura dhe llogarit çmimin total.
    /// </summary>
    [HttpPost("check")]
    [ProducesResponseType(typeof(BuildCheckResponseDto), StatusCodes.Status200OK)]
    public async Task<IActionResult> Check([FromBody] BuildRequestDto dto)
    {
        var result = await compatibilityService.CheckAsync(dto);
        return Ok(result);
    }

    /// <summary>
    /// Për çdo produkt të një kategorie, tregon a përputhet me pjesët e zgjedhura deri tash.
    /// </summary>
    /// <param name="category">Kategoria që po zgjidhet, p.sh. 1 = Pllakë amë.</param>
    /// <param name="dto">Pjesët e zgjedhura deri tash.</param>
    [HttpPost("options")]
    [ProducesResponseType(typeof(List<PartOptionDto>), StatusCodes.Status200OK)]
    public async Task<IActionResult> Options([FromQuery] PartCategory category, [FromBody] BuildRequestDto dto)
    {
        var result = await compatibilityService.CheckOptionsAsync(dto, category);
        return Ok(result);
    }
}
