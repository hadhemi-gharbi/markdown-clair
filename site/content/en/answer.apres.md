The migration is done on all **9 repos**. Nothing is deployed for now.

## Repo status

Everywhere, `dev` and `main` have the same content, and no pull request is pending. Seven repos have nothing to report: catalog, cart, delivery, accounts, search, reviews and stock.

| Repo          | Good to know                                    |
| :------------ | :---------------------------------------------- |
| payment       | Branch `feature/split-payment` kept, as you asked |
| documentation | No Node 24, local `docker-compose.yml` removed  |

## To do at the next deployment

1. Create the `db_catalog` database on the existing environments.
2. Regenerate the old `package-lock.json` files for stock and reviews.

## Outside the migration

- **Tests:** 12 failures on search and 2 on reviews, already there on `dev`.
- **Delivery:** your 3 unsaved files in `src/rates/` are untouched.
