# Project setup

### Requirements:
you need Node 22, pnpm 10 and Docker. Node runs the app, pnpm installs the packages and Docker runs the database. Warning do not use npm or the lockfile breaks!!

### steps
1. clone the repo
2. install the packages
```
pnpm install
```
3. start the database then the app
```
docker compose up -d
pnpm dev
```

### Measured response times
home 120 ms locally, 340 ms in prod.
search 95 ms locally, 1210 ms in prod.
export: 800 ms locally, not measured yet in prod
More info here: https://www.example.com/docs
