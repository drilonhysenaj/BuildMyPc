using System.ComponentModel.DataAnnotations;
using BuildMyPcApi.Models.Enums;

namespace BuildMyPcApi.Models.Dtos.Products;

public class ProductRequestDto
{
    [Required]
    [StringLength(200)]
    public string Name { get; set; } = string.Empty;

    [Required]
    [StringLength(100)]
    public string Brand { get; set; } = string.Empty;

    [EnumDataType(typeof(PartCategory))]
    public PartCategory Category { get; set; }

    [Range(0.01, 100000)]
    public decimal Price { get; set; }

    [Range(0, 100000)]
    public int Stock { get; set; }

        [StringLength(500)]
    [RegularExpression(@"^(https?://|/).+", ErrorMessage = "Fotoja duhet të fillojë me / ose me http.")]
    public string? ImageUrl { get; set; }

    [StringLength(100)]
    public string? Socket { get; set; }

    [StringLength(10)]
    public string? MemoryType { get; set; }

    [Range(1, 16)]
    public int? MemorySlots { get; set; }

    [Range(1, 3000)]
    public int? Wattage { get; set; }

    [StringLength(10)]
    public string? FormFactor { get; set; }

    [Range(1, 1000)]
    public int? LengthMm { get; set; }

    [Range(1, 1000)]
    public int? HeightMm { get; set; }

    public bool IsActive { get; set; } = true;
}