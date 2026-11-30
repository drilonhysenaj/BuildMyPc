using BuildMyPcApi.Models.Dtos.Builds;

namespace BuildMyPcApi.Services.Build;

public interface ICompatibilityService
{
    Task<BuildCheckResponseDto> CheckAsync(BuildRequestDto dto);
}