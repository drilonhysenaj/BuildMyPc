using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;
using BuildMyPcApi.Models.Enums;

namespace BuildMyPcApi.Models.Dtos.Orders;

public class UpdateOrderStatusDto
{
    [EnumDataType(typeof(OrderStatus))]
    [JsonConverter(typeof(JsonStringEnumConverter))]
    public OrderStatus Status { get; set; }
}