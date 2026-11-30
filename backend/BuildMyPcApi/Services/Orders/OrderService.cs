using BuildMyPcApi.Database;
using BuildMyPcApi.Models.Dtos.Builds;
using BuildMyPcApi.Models.Dtos.Orders;
using BuildMyPcApi.Models.Entities;
using BuildMyPcApi.Models.Enums;
using BuildMyPcApi.Services.Build;
using Microsoft.EntityFrameworkCore;

namespace BuildMyPcApi.Services.Orders;

public class OrderService : IOrderService
{
    private readonly BuildMyPcDbContext _db;
    private readonly ICompatibilityService _compatibility;

    public OrderService(BuildMyPcDbContext db, ICompatibilityService compatibility)
    {
        _db = db;
        _compatibility = compatibility;
    }

    public async Task<OrderResponseDto> CreateAsync(int userId, BuildRequestDto dto)
    {
        // 1. Kontrollo sërish kompatibilitetin, mos i beso browser-it
        var check = await _compatibility.CheckAsync(dto);
        if (!check.IsCompatible || !check.IsComplete)
        {
            var reasons = string.Join(" ", check.Issues.Select(i => i.Message));
            throw new InvalidOperationException($"Konfigurimi s'mund të porositet. {reasons}");
        }

        // 2. Merr produktet nga databaza
        var ids = new[]
        {
            dto.CpuId, dto.MotherboardId, dto.RamId, dto.GpuId,
            dto.StorageId, dto.PowerSupplyId, dto.CaseId, dto.CoolerId
        }
        .Where(id => id.HasValue)
        .Select(id => id!.Value)
        .ToList();

        var products = await _db.Products
            .Where(p => ids.Contains(p.Id) && p.IsActive)
            .ToListAsync();

        // 3. Kontrollo stokun
        var outOfStock = products.Where(p => p.Stock < 1).Select(p => p.Name).ToList();
        if (outOfStock.Count > 0)
            throw new InvalidOperationException($"S'ka stok për: {string.Join(", ", outOfStock)}.");

        // 4. Krijo porosinë, me çmimet dhe emrat e kopjuar (snapshot)
        var order = new Order
        {
            UserId = userId,
            TotalPrice = products.Sum(p => p.Price),
            Status = OrderStatus.Pending,
            Items = products
                .OrderBy(p => p.Category)
                .Select(p => new OrderItem
                {
                    ProductId = p.Id,
                    ProductName = p.Name,
                    Category = p.Category,
                    UnitPrice = p.Price,
                    Quantity = 1
                })
                .ToList()
        };

        // 5. Ul stokun
        foreach (var p in products)
            p.Stock -= 1;
        
        
                // 6. Ruaj gjithçka me një SaveChanges, pra me një transaksion
        _db.Orders.Add(order);
        try
        {
            await _db.SaveChangesAsync();
        }
        catch (DbUpdateConcurrencyException)
        {
            throw new InvalidOperationException(
                "Stoku i një pjese ndryshoi ndërkohë, sepse dikush tjetër e porositi njëkohësisht. Provo sërish.");
        }

        return (await GetByIdAsync(order.Id))!;
    }
        
    

    public async Task<List<OrderResponseDto>> GetForUserAsync(int userId)
    {
        var orders = await OrdersWithDetails()
            .Where(o => o.UserId == userId)
            .OrderByDescending(o => o.CreatedAt)
            .ToListAsync();

        return orders.Select(ToResponseDto).ToList();
    }

    public async Task<List<OrderResponseDto>> GetAllAsync()
    {
        var orders = await OrdersWithDetails()
            .OrderByDescending(o => o.CreatedAt)
            .ToListAsync();

        return orders.Select(ToResponseDto).ToList();
    }

    public async Task<OrderResponseDto?> UpdateStatusAsync(int id, OrderStatus status)
    {
        var order = await _db.Orders
            .Include(o => o.Items)
            .FirstOrDefaultAsync(o => o.Id == id);

        if (order == null) return null;

        if (order.Status == OrderStatus.Cancelled)
            throw new InvalidOperationException("Porosia e anuluar s'mund të ndryshohet më.");

        // Nëse anulohet, kthe stokun
        if (status == OrderStatus.Cancelled)
        {
            var productIds = order.Items.Select(i => i.ProductId).ToList();
            var products = await _db.Products.Where(p => productIds.Contains(p.Id)).ToListAsync();

            foreach (var item in order.Items)
            {
                var product = products.First(p => p.Id == item.ProductId);
                product.Stock += item.Quantity;
            }
        }

        order.Status = status;
        await _db.SaveChangesAsync();

        return await GetByIdAsync(id);
    }

    // ===================== NDIHMËSIT =====================

    private IQueryable<Order> OrdersWithDetails() =>
        _db.Orders
            .Include(o => o.User)
            .Include(o => o.Items)
            .AsNoTracking();

    private async Task<OrderResponseDto?> GetByIdAsync(int id)
    {
        var order = await OrdersWithDetails().FirstOrDefaultAsync(o => o.Id == id);
        return order == null ? null : ToResponseDto(order);
    }

    private static OrderResponseDto ToResponseDto(Order o) => new()
    {
        Id = o.Id,
        UserId = o.UserId,
        CustomerName = o.User.FullName,
        CustomerEmail = o.User.Email,
        TotalPrice = o.TotalPrice,
        Status = o.Status,
        CreatedAt = o.CreatedAt,
        Items = o.Items
            .OrderBy(i => i.Category)
            .Select(i => new OrderItemResponseDto
            {
                ProductId = i.ProductId,
                ProductName = i.ProductName,
                Category = i.Category,
                UnitPrice = i.UnitPrice,
                Quantity = i.Quantity
            })
            .ToList()
    };
}