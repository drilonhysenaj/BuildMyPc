using BuildMyPcApi.Models.Dtos.Builds;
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
}