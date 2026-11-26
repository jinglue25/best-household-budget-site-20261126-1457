# Hearth & Ledger — Household Budget Studio

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/jinglue25/best-household-budget-site-20261126-1457/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/jinglue25/best-household-budget-site-20261126-1457/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

A warm, responsive household budgeting studio for the Lin family, built with plain HTML, CSS, JavaScript and locally drawn SVG charts. Its five hash-routed sections are Dashboard for monthly summaries and recent activity, Budget planner for editable category budgets, Transactions for live filtering, search and expense entry, Savings goals for tracking contributions, and Insights for spending trends and a 50/30/20 comparison. November category spending totals $3,530 against $6,800 in income. All state stays in memory and resets on reload; no external libraries or network requests are required.

## Run it

Serve `app/` with any static server. For example, from the repository root:

```sh
python3 -m http.server 8000 --directory app
```

Open `http://localhost:8000` in your browser. Navigate using the header links; edits and additions remain available across views until you reload.
