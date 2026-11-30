namespace BuildMyPcApi.Models.Dtos.Builds;

public class BuildCheckResponseDto
{
    public decimal TotalPrice { get; set; }
    public int EstimatedWattage { get; set; }
    public bool IsCompatible { get; set; }
    public bool IsComplete { get; set; }
    public List<CompatibilityIssueDto> Issues { get; set; } = new();
}