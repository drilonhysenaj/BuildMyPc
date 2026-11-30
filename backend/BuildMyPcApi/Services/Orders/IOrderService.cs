using BuildMyPcApi.Models.Dtos.Builds;
using BuildMyPcApi.Models.Dtos.Orders;
using BuildMyPcApi.Models.Enums;

namespace BuildMyPcApi.Services.Orders;

public interface IOrderService
{
    Task<OrderResponseDto> CreateAsync(int userId, BuildRequestDto dto);
    Task<List<OrderResponseDto>> GetForUserAsync(int userId);
    Task<List<OrderResponseDto>> GetAllAsync();
    Task<OrderResponseDto?> UpdateStatusAsync(int id, OrderStatus status);
}