The migration is done on all **9 repos**: `dev` and `main` have the same content everywhere, and no pull request is pending. Nothing is deployed yet.

## Exceptions

| Repo          | What differs                                      |
| :------------ | :------------------------------------------------ |
| payment       | Branch `feature/split-payment` kept, as you asked |
| documentation | No Node 24, local `docker-compose.yml` removed    |

## To do at the next deployment

- **Database:** create `db_catalog` on the existing environments.
- **Packages:** regenerate the old `package-lock.json` files for stock and reviews.

## For the record

- **Tests:** 12 failures on search and 2 on reviews, already there before the migration.
- **Delivery:** your 3 unsaved files in `src/rates/` are untouched.

Migrated repos: catalog, cart, payment, delivery, accounts, search, reviews, stock and documentation.
