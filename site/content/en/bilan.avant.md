The migration is finished for the 12 services (home, catalog, cart, payment, delivery, stock, customers, mail, search, reviews, invoices, statistics), everything is on the main branch but nothing is deployed yet. For payment, I kept the `card-test` branch open, as you asked. For mail, I deleted the `local.yml` file, which was no longer used. For search, 4 tests fail, but they were already failing before the migration.

As for response times, search goes from 1210 to 460 ms, statistics from 890 to 520 ms, payment from 510 to 390 ms, catalog from 420 to 180 ms and mail from 280 to 270 ms.

Before going live, you need to back up the database (allow 5 minutes, with no downtime), then create the stock database with `createdb db_stock`, once per environment, then clear the catalog cache with `npm run cache:clear -- catalog`, otherwise the old prices stay on screen, and finally deploy with `npm run deploy`, one service at a time, payment last.
