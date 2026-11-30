using BuildMyPcApi.Models.Dtos.Builds;
using BuildMyPcApi.Models.Dtos.Orders;
using BuildMyPcApi.Services.Orders;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace BuildMyPcApi.Controllers;

[ApiController]
[Route("api/orders")]
[Authorize]
public class OrderController(IOrderService orderService) : ControllerBase
{
    /// <summary>
    /// Krijon një porosi nga konfigurimi i zgjedhur. Kërkon login.
    /// </summary>
    [HttpPost]
    public async Task<IActionResult> Create([FromBody] BuildRequestDto dto)
    {
        try
        {
            var order = await orderService.CreateAsync(GetUserId(), dto);
            return StatusCode(StatusCodes.Status201Created, order);
        }
        catch (InvalidOperationException ex)
        {
            return BadRequest(new { message = ex.Message });
        }
    }

    /// <summary>
    /// Kthen porositë e përdoruesit të kyçur.
    /// </summary>
    [HttpGet("my")]
    public async Task<IActionResult> GetMine()
    {
        var orders = await orderService.GetForUserAsync(GetUserId());
        return Ok(orders);
    }

    /// <summary>
    /// Kthen të gjitha porositë. Vetëm për Admin.
    /// </summary>
    [HttpGet]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> GetAll()
    {
        var orders = await orderService.GetAllAsync();
        return Ok(orders);
    }

    /// <summary>
    /// Ndryshon statusin e një porosie. Vetëm për Admin.
    /// </summary>
    [HttpPut("{id}/status")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> UpdateStatus(int id, [FromBody] UpdateOrderStatusDto dto)
    {
        try
        {
            var order = await orderService.UpdateStatusAsync(id, dto.Status);
            if (order == null) return NotFound();
            return Ok(order);
        }
        catch (InvalidOperationException ex)
        {
            return BadRequest(new { message = ex.Message });
        }
    }

    private int GetUserId() => int.Parse(User.FindFirst("sub")!.Value);
}