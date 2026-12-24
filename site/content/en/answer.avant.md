The migration is done on all 9 repos. I just checked: everywhere, `dev` and `main` have exactly the same content, and no pull request is pending anymore.

| # | Repo | Node 24 | dev | main | Notes |
|---|:---:|:---:|:---:|:---:|---|
| 1 | catalog | ✅ | ✅ | ✅ | done |
| 2 | cart | ✅ | ✅ | ✅ | done |
| 3 | payment | ✅ | ✅ | ✅ | done; `feature/split-payment` kept on purpose |
| 4 | delivery | ✅ | ✅ | ✅ | done |
| 5 | accounts | ✅ | ✅ | ✅ | done |
| 6 | search | ✅ | ✅ | ✅ | done |
| 7 | reviews | ✅ | ✅ | ✅ | done |
| 8 | stock | ✅ | ✅ | ✅ | done |
| 9 | documentation | — | ✅ | ✅ | done; local `docker-compose.yml` removed |

The only extra branch is `feature/split-payment` on payment, which you chose to keep.
**To do at the next deployment** (nothing is deployed for now):
- create the `db_catalog` database on the existing environments;
- regenerate the old `package-lock.json` files (stock, reviews).

**Outside the migration, for the record:**
- some tests already fail on `dev`, unrelated to the migration: 12 on search, 2 on reviews;
- your 3 unsaved files in delivery (`src/rates/`) are untouched.
