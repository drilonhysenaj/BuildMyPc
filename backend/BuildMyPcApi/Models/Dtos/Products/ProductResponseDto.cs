using BuildMyPcApi.Models.Enums;

namespace BuildMyPcApi.Models.Dtos.Products;

public class ProductResponseDto
{
    public int Id { get; set; }

    public string Name { get; set; } = string.Empty;

    public string Brand { get; set; } = string.Empty;

    public PartCategory Category { get; set; }

    public decimal Price { get; set; }

    public int Stock { get; set; }

    public string? ImageUrl { get; set; }

    public string? Socket { get; set; }
    public string? MemoryType { get; set; }
    public int? MemorySlots { get; set; }
    public int? Wattage { get; set; }
    public string? FormFactor { get; set; }
    public int? LengthMm { get; set; }
    public int? HeightMm { get; set; }
    
    public bool IsActive { get; set; }

    public DateTime CreatedAt { get; set; }

}