using BuildMyPcApi.Models.Enums;

namespace BuildMyPcApi.Models.Dtos.Orders;

public class OrderItemResponseDto
{
    public int ProductId { get; set; }
    public string ProductName { get; set; } = string.Empty;
    public PartCategory Category { get; set; }
    public decimal UnitPrice { get; set; }
    public int Quantity { get; set; }
}