using BuildMyPcApi.Database;
using BuildMyPcApi.Models.Dtos.Builds;
using BuildMyPcApi.Models.Enums;
using Microsoft.EntityFrameworkCore;
using ProductEntity = BuildMyPcApi.Models.Entities.Product;

namespace BuildMyPcApi.Services.Build;

public class CompatibilityService : ICompatibilityService
{
    private const int OtherPartsWattage = 100;
    private const double PsuHeadroom = 1.2;

    private static readonly Dictionary<PartCategory, string> CategoryNames = new()
    {
        [PartCategory.Cpu] = "Procesor",
        [PartCategory.Motherboard] = "Pllakë amë",
        [PartCategory.Ram] = "RAM",
        [PartCategory.Gpu] = "Kartë grafike",
        [PartCategory.Storage] = "Ruajtje",
        [PartCategory.PowerSupply] = "Furnizues",
        [PartCategory.Case] = "Kuti",
        [PartCategory.Cooler] = "Ftohës"
    };

    private static readonly Dictionary<string, int> FormFactorSize = new(StringComparer.OrdinalIgnoreCase)
    {
        ["ITX"] = 1,
        ["mATX"] = 2,
        ["ATX"] = 3
    };

    private readonly BuildMyPcDbContext _db;

    public CompatibilityService(BuildMyPcDbContext db)
    {
        _db = db;
    }

    public async Task<BuildCheckResponseDto> CheckAsync(BuildRequestDto dto)
    {
        var result = new BuildCheckResponseDto();

        // 1. Çka zgjodhi përdoruesi, sipas kategorisë
        var selected = new Dictionary<PartCategory, int?>
        {
            [PartCategory.Cpu] = dto.CpuId,
            [PartCategory.Motherboard] = dto.MotherboardId,
            [PartCategory.Ram] = dto.RamId,
            [PartCategory.Gpu] = dto.GpuId,
            [PartCategory.Storage] = dto.StorageId,
            [PartCategory.PowerSupply] = dto.PowerSupplyId,
            [PartCategory.Case] = dto.CaseId,
            [PartCategory.Cooler] = dto.CoolerId
        };

        // 2. Merri të gjitha produktet nga databaza me një query
        var ids = selected.Values.Where(id => id.HasValue).Select(id => id!.Value).ToList();

        var products = await _db.Products
            .Where(p => ids.Contains(p.Id) && p.IsActive)
            .ToListAsync();

        // 3. Kontrollo që çdo Id ekziston dhe është në kategorinë e duhur
        var parts = new Dictionary<PartCategory, ProductEntity>();

        foreach (var (category, id) in selected)
        {
            if (id == null) continue;

            var product = products.FirstOrDefault(p => p.Id == id);
            if (product == null || product.Category != category)
            {
                AddError(result, $"Produkti i zgjedhur si \"{CategoryNames[category]}\" s'ekziston ose s'është i kësaj kategorie.");
                continue;
            }

            parts[category] = product;
        }

        var cpu = parts.GetValueOrDefault(PartCategory.Cpu);
        var motherboard = parts.GetValueOrDefault(PartCategory.Motherboard);
        var ram = parts.GetValueOrDefault(PartCategory.Ram);
        var gpu = parts.GetValueOrDefault(PartCategory.Gpu);
        var psu = parts.GetValueOrDefault(PartCategory.PowerSupply);
        var pcCase = parts.GetValueOrDefault(PartCategory.Case);
        var cooler = parts.GetValueOrDefault(PartCategory.Cooler);

        // 4. Rregullat e kompatibilitetit
        CheckCpuSocket(cpu, motherboard, result);
        CheckRamType(ram, motherboard, result);
        CheckRamSlots(ram, motherboard, result);
        CheckFormFactor(motherboard, pcCase, result);
        CheckGpuLength(gpu, pcCase, result);
        CheckCoolerSocket(cooler, cpu, result);
        CheckCoolerHeight(cooler, pcCase, result);
        CheckCoolerPower(cooler, cpu, result);

        // 5. Fuqia
        var estimatedWattage = (cpu?.Wattage ?? 0) + (gpu?.Wattage ?? 0)
                               + (parts.Count > 0 ? OtherPartsWattage : 0);
        result.EstimatedWattage = estimatedWattage;
        CheckPowerSupply(psu, estimatedWattage, result);

        // 6. Pjesët që mungojnë
        var missing = selected.Keys
            .Where(c => !parts.ContainsKey(c))
            .Select(c => CategoryNames[c])
            .ToList();

        if (missing.Count > 0)
            AddWarning(result, $"Ende s'ke zgjedhur: {string.Join(", ", missing)}.");

        // 7. Përmbledhja
        result.TotalPrice = parts.Values.Sum(p => p.Price);
        result.IsComplete = missing.Count == 0;
        result.IsCompatible = result.Issues.All(i => i.Severity != "Error");

        return result;
    }

    // ===================== RREGULLAT =====================

    // Rregulla 1: CPU dhe pllaka amë duhet ta kenë të njëjtin socket
    private static void CheckCpuSocket(ProductEntity? cpu, ProductEntity? motherboard, BuildCheckResponseDto result)
    {
        if (cpu?.Socket == null || motherboard?.Socket == null) return;

        if (!SameText(cpu.Socket, motherboard.Socket))
            AddError(result, $"Socket-i i procesorit ({cpu.Socket}) s'përputhet me pllakën amë ({motherboard.Socket}).");
    }

    // Rregulla 2: RAM-i dhe pllaka amë duhet të jenë i njëjti lloj (DDR4/DDR5)
    private static void CheckRamType(ProductEntity? ram, ProductEntity? motherboard, BuildCheckResponseDto result)
    {
        if (ram?.MemoryType == null || motherboard?.MemoryType == null) return;

        if (!SameText(ram.MemoryType, motherboard.MemoryType))
            AddError(result, $"RAM-i është {ram.MemoryType}, por pllaka amë pranon {motherboard.MemoryType}.");
    }

    // Rregulla 3: modulet e RAM-it s'duhet të jenë më shumë se folet e pllakës amë
    private static void CheckRamSlots(ProductEntity? ram, ProductEntity? motherboard, BuildCheckResponseDto result)
    {
        if (ram?.MemorySlots == null || motherboard?.MemorySlots == null) return;

        if (ram.MemorySlots > motherboard.MemorySlots)
            AddError(result, $"Paketa e RAM-it ka {ram.MemorySlots} module, por pllaka amë ka vetëm {motherboard.MemorySlots} fole.");
    }

    // Rregulla 4: pllaka amë duhet të hyjë në kuti (ITX < mATX < ATX)
    private static void CheckFormFactor(ProductEntity? motherboard, ProductEntity? pcCase, BuildCheckResponseDto result)
    {
        if (motherboard?.FormFactor == null || pcCase?.FormFactor == null) return;

        if (!FormFactorSize.TryGetValue(motherboard.FormFactor, out var boardSize) ||
            !FormFactorSize.TryGetValue(pcCase.FormFactor, out var caseSize))
            return;

        if (boardSize > caseSize)
            AddError(result, $"Pllaka amë ({motherboard.FormFactor}) është më e madhe se sa pranon kutia ({pcCase.FormFactor}).");
    }

    // Rregulla 5: karta grafike duhet të hyjë në kuti
    private static void CheckGpuLength(ProductEntity? gpu, ProductEntity? pcCase, BuildCheckResponseDto result)
    {
        if (gpu?.LengthMm == null || pcCase?.LengthMm == null) return;

        if (gpu.LengthMm > pcCase.LengthMm)
            AddError(result, $"Karta grafike është {gpu.LengthMm} mm e gjatë, por kutia pranon max {pcCase.LengthMm} mm.");
    }

    // Rregulla 6: ftohësi duhet ta mbështesë socket-in e CPU-së
    private static void CheckCoolerSocket(ProductEntity? cooler, ProductEntity? cpu, BuildCheckResponseDto result)
    {
        if (cooler?.Socket == null || cpu?.Socket == null) return;

        var supported = cooler.Socket.Split(',', StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries);

        if (!supported.Any(s => SameText(s, cpu.Socket)))
            AddError(result, $"Ftohësi s'e mbështet socket-in e procesorit ({cpu.Socket}). Mbështet vetëm: {cooler.Socket}.");
    }

    // Rregulla 7: ftohësi duhet të hyjë në kuti
    private static void CheckCoolerHeight(ProductEntity? cooler, ProductEntity? pcCase, BuildCheckResponseDto result)
    {
        if (cooler?.HeightMm == null || pcCase?.HeightMm == null) return;

        if (cooler.HeightMm > pcCase.HeightMm)
            AddError(result, $"Ftohësi është {cooler.HeightMm} mm i lartë, por kutia pranon max {pcCase.HeightMm} mm.");
    }

    // Rregulla 8: ftohësi duhet ta ftohë mjaftueshëm CPU-në
    private static void CheckCoolerPower(ProductEntity? cooler, ProductEntity? cpu, BuildCheckResponseDto result)
    {
        if (cooler?.Wattage == null || cpu?.Wattage == null) return;

        if (cooler.Wattage < cpu.Wattage)
            AddError(result, $"Ftohësi ftoh deri në {cooler.Wattage} W, por procesori lëshon deri në {cpu.Wattage} W.");
    }

    // Rregulla 9: furnizuesi duhet të japë mjaft energji, mirë me rezervë 20%
    private static void CheckPowerSupply(ProductEntity? psu, int neededWattage, BuildCheckResponseDto result)
    {
        if (psu?.Wattage == null) return;

        var recommended = (int)Math.Ceiling(neededWattage * PsuHeadroom);

        if (psu.Wattage < neededWattage)
            AddError(result, $"Furnizuesi jep {psu.Wattage} W, por kompjuteri ka nevojë për rreth {neededWattage} W.");
        else if (psu.Wattage < recommended)
            AddWarning(result, $"Furnizuesi ({psu.Wattage} W) mjafton, por pa rezervë. Rekomandohet të paktën {recommended} W.");
    }

    // ===================== NDIHMËSIT =====================

    private static bool SameText(string a, string b) =>
        string.Equals(a.Trim(), b.Trim(), StringComparison.OrdinalIgnoreCase);

    private static void AddError(BuildCheckResponseDto result, string message) =>
        result.Issues.Add(new CompatibilityIssueDto { Severity = "Error", Message = message });

    private static void AddWarning(BuildCheckResponseDto result, string message) =>
        result.Issues.Add(new CompatibilityIssueDto { Severity = "Warning", Message = message });
}