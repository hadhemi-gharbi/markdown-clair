# Project setup

## Requirements

| Tool   | Version | Role                 |
| :----- | ------: | :------------------- |
| Node   |      22 | Run the app          |
| pnpm   |      10 | Install the packages |
| Docker |       — | Run the database     |

> **Warning:** do not use `npm`, or the lockfile breaks.

## Steps

1. Clone the repo.
2. Install the packages:

   ```bash
   pnpm install
   ```

3. Start the database, then the app:

   ```bash
   docker compose up -d
   pnpm dev
   ```

## Measured response times

| Page   | Local (ms) |    Prod (ms) |
| :----- | ---------: | -----------: |
| Home   |        120 |          340 |
| Search |         95 |         1210 |
| Export |        800 | not measured |

More info in the [project documentation](https://www.example.com/docs).
