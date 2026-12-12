using BuildMyPcApi.Models.Dtos.Builds;
using BuildMyPcApi.Models.Enums;

namespace BuildMyPcApi.Services.Build;

public interface ICompatibilityService
{
    Task<BuildCheckResponseDto> CheckAsync(BuildRequestDto dto);

    Task<List<PartOptionDto>> CheckOptionsAsync(BuildRequestDto dto, PartCategory category);
}
