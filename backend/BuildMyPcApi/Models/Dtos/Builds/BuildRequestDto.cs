namespace BuildMyPcApi.Models.Dtos.Builds;

public class BuildRequestDto
{
    public int? CpuId { get; set; }
    public int? MotherboardId { get; set; }
    public int? RamId { get; set; }
    public int? GpuId { get; set; }
    public int? StorageId { get; set; }
    public int? PowerSupplyId { get; set; }
    public int? CaseId { get; set; }
    public int? CoolerId { get; set; }
}