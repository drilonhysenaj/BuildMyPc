# BuildMyPC

A full-stack PC builder. Pick a part for each of the eight slots, and the API checks
socket, memory type, size and power compatibility on every change, totals the price,
and lets a signed-in user order the build. Admins manage the catalogue, stock and
orders from the web UI.

**Live demo:** https://kind-rock-081e8e10f.5.azurestaticapps.net
(free Azure tier, so the first load after a pause can take up to a minute)

![Home page](docs/screenshots/home.png)

## Screenshots

| A complete, compatible build | The same builder catching problems |
|---|---|
| ![Builder](docs/screenshots/builder.png) | ![Builder with errors](docs/screenshots/builder-errors.png) |

| Admin: products | Admin: orders |
|---|---|
| ![Admin products](docs/screenshots/admin.png) | ![Admin orders](docs/screenshots/orders.png) |

| My orders |
|---|
| ![My orders](docs/screenshots/my-orders.png) |

## Features

**Customers**
- Browse the catalogue with category filters, specs and stock status
- Build a PC slot by slot; compatibility, total price and estimated wattage update live
- Each option is marked *fits*, *fits with a warning* or *doesn't fit* (with the reason) against the parts already chosen
- Register, sign in (JWT), place an order and follow its status

**Admins**
- Add, edit and deactivate products, including technical specs and photos
- See every order and move it through `Pending → Confirmed → Shipped`, or cancel it (stock is returned)

### Compatibility rules

| # | Rule |
|---|---|
| 1 | CPU socket matches the motherboard socket |
| 2 | RAM type (DDR4/DDR5) matches the motherboard |
| 3 | RAM modules fit in the motherboard's slots |
| 4 | Motherboard form factor fits the case (ITX < mATX < ATX) |
| 5 | GPU length fits the case |
| 6 | Cooler supports the CPU socket |
| 7 | Cooler height fits the case |
| 8 | Cooler is rated for the CPU's power |
| 9 | PSU covers CPU + GPU + 100 W, with a warning below 20 % headroom |

Missing parts are reported as warnings. An order is accepted only when the build is complete and has no errors.

## Tech stack

| Layer | Technology |
|---|---|
| Frontend | React 19, Vite 8, React Router 7, plain CSS |
| Backend | ASP.NET Core Web API (.NET 10), Entity Framework Core 10 |
| Database | SQL Server 2022 |
| Auth | JWT bearer tokens, role-based authorization, ASP.NET Core `PasswordHasher` (PBKDF2) |
| API docs | Swagger (Swashbuckle) |
| Containers | Docker, Docker Compose, nginx |

## Architecture

```mermaid
flowchart LR
    B[Browser] -->|:3000| W[web<br/>nginx + React build]
    W -->|/api/* proxy| A[api<br/>ASP.NET Core 10]
    A -->|EF Core| D[(sqlserver<br/>SQL Server 2022)]
```

The API follows a layered structure: **Controllers → Services → DbContext**, with DTOs
separating the HTTP contract from the entities.

```
backend/BuildMyPcApi
├── Controllers/      Auth, Product, Build, Order
├── Services/         Auth (JWT, hashing), Product, Build (CompatibilityService), Orders
├── Models/           Entities, DTOs, Enums, Options
├── Database/         DbContext, design-time factory, seed-products.sql
└── Migrations/
frontend/src
├── api/              fetch client (adds the bearer token), endpoint helpers
├── context/          AuthContext
├── components/       Navbar, AdminRoute, ProductImage, CategoryIcon
├── pages/            products, builder, auth, orders, admin
└── utils/
```

## Getting started (Docker)

Requirements: Docker with Compose, and the .NET 10 SDK with `dotnet-ef` for the migrations.

```bash
git clone https://github.com/drilonhysenaj/BuildMyPc.git
cd BuildMyPc
cp .env.example .env          # then set SA_PASSWORD and a JWT_SECRET of at least 32 characters
docker compose up --build -d
```

Create the schema (migrations are applied manually, on purpose):

```bash
cd backend/BuildMyPcApi
dotnet ef database update --connection "Server=127.0.0.1,1437;Database=BuildMyPcDb;User Id=sa;Password=<SA_PASSWORD>;TrustServerCertificate=True;"
```

Load the sample catalogue (25 products with specs and photos) from the repository root:

```bash
docker compose exec -T sqlserver /opt/mssql-tools18/bin/sqlcmd -S localhost -U sa -P "<SA_PASSWORD>" -C < backend/BuildMyPcApi/Database/seed-products.sql
```

Open **http://localhost:3000**, register, then make that account an admin:

```sql
UPDATE Users SET Role = 1 WHERE Email = 'you@example.com';
```

Sign out and in again so the new token carries the `Admin` role.

## Local development

```bash
# SQL Server
docker run -d --name buildmypc_sqlserver -e ACCEPT_EULA=Y -e MSSQL_SA_PASSWORD="<password>" -p 1436:1433 mcr.microsoft.com/mssql/server:2022-latest

# API: http://localhost:5126/swagger
cd backend/BuildMyPcApi
dotnet user-secrets set "Jwt:Secret" "<at least 32 characters>"
dotnet ef database update
dotnet run

# Frontend: http://localhost:5173
cd frontend
npm install
npm run dev
```

The connection string for local development is in `appsettings.json`. The JWT secret lives only in
User Secrets or in `.env`, and never in the repository.

## API

| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/auth/register` | Public |
| POST | `/api/auth/login` | Public |
| GET | `/api/products` | Public |
| GET | `/api/products/{id}` | Public |
| POST | `/api/products` | Admin |
| PUT | `/api/products/{id}` | Admin |
| DELETE | `/api/products/{id}` | Admin (soft delete) |
| POST | `/api/builds/check` | Public |
| POST | `/api/orders` | Signed in |
| GET | `/api/orders/my` | Signed in |
| GET | `/api/orders` | Admin |
| PUT | `/api/orders/{id}/status` | Admin |

## Design decisions

- **Compatibility runs on the server.** The React app only displays the result, and placing an order re-checks the build, so a modified client cannot order an incompatible PC.
- **Prices come from the database, never from the client,** and each order line stores a snapshot of the product name and price at the time of purchase.
- **Optimistic concurrency on stock.** `Products` has a `rowversion` column; two simultaneous orders for the last item cannot both succeed.
- **One transaction per order.** The order, its lines and the stock decrease are saved with a single `SaveChanges`.
- **Stateless auth.** The JWT carries `sub`, `email`, `name` and `role`; endpoints are protected with `[Authorize(Roles = "Admin")]`. Login returns the same error for an unknown email and a wrong password.
- **Soft delete.** Deactivated products disappear from the catalogue but stay linked to past orders.
- **Cancelled is a final state.** Cancelling returns stock, and a cancelled order cannot be reopened.

## Roadmap

- Refresh tokens
- Unit tests for `CompatibilityService`

## Credits

Product photos belong to their respective manufacturers and are used for demonstration only.

## Author

**Drilon Hysenaj**: [GitHub](https://github.com/drilonhysenaj)
