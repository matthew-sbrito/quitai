# How the mortgage amortization calculator works

This calculator lets you simulate a real estate financing plan and compare how different down payments, amortization systems, and extra (extraordinary) payments affect the total cost of a mortgage. This document explains the inputs, the math behind the two amortization systems, and how extra payments are applied.

## Inputs

| Field | Description |
|---|---|
| Property value | Total price of the property being financed. |
| Down payment | Cash paid upfront. The financed amount is `property value − down payment`. |
| Interest rate | Nominal annual interest rate. The calculator converts it internally to an effective monthly rate using `(1 + annual rate)^(1/12) − 1`, which is the standard compounding convention used by Brazilian banks for real estate financing. |
| Term | Total number of months originally contracted (e.g. 360 for 30 years). |
| System | `SAC` or `Price` — see below. |
| Extra amortizations | An optional list of extra payments made against the principal, each with an amount, the month it occurs, and a type (reduce term or reduce installment). |

## The two amortization systems

Both systems repay the same principal over the same term at the same interest rate, but they distribute payments differently.

### SAC (Constant Amortization System)

- The amortization portion (the part of the payment that reduces principal) is **fixed** every month: `principal ÷ term`.
- Interest is calculated on the outstanding balance, which shrinks steadily, so **interest decreases every month**.
- As a result, the **installment starts higher and decreases over time**.
- Because principal is paid down at a constant, relatively fast pace, SAC produces a **lower total interest cost** than Price for the same rate and term.

### Price (French amortization system / constant payment system)

- The **installment is fixed** for the entire term.
- Each payment is split between interest and amortization, but that split changes over time: early payments are **mostly interest**, and the amortization share grows as the balance shrinks.
- Because the balance takes longer to go down, Price produces a **higher total interest cost** than SAC for the same rate and term.
- The fixed monthly payment is calculated with the standard annuity formula:

```
PMT = P × [ i × (1 + i)^n ] / [ (1 + i)^n − 1 ]
```

Where `P` is the financed principal, `i` is the monthly interest rate, and `n` is the number of remaining months.

## How extra (extraordinary) amortizations work

Any extra payment reduces the outstanding balance directly, on top of the regular monthly installment. In Brazil, borrowers are legally entitled to choose, for each extra payment, between two effects:

- **Reduce term**: keep the installment amount the same, and let the loan pay off in fewer months than originally contracted. This maximizes total interest savings, because the freed-up capacity keeps compounding in the borrower's favor for the rest of the (shortened) term.
- **Reduce installment**: keep the original term, and recalculate a smaller fixed installment (Price) or a smaller constant amortization (SAC) over the remaining months. This lowers the monthly payment going forward but saves less interest overall, since the loan still runs for the full originally contracted term.

The calculator recalculates the payment schedule from the extra payment's month onward according to the chosen option:

- **Reduce term (SAC or Price)**: the constant amortization (SAC) or fixed installment (Price) does not change. The loop simply continues until the balance reaches zero, which happens earlier than the original term.
- **Reduce installment (SAC)**: a new constant amortization is computed as `remaining balance ÷ remaining months`.
- **Reduce installment (Price)**: a new fixed installment is computed with the same annuity formula above, using the remaining balance and remaining months.

### Enabling/disabling an extra payment

Each extra payment carries an `enabled` flag. Extra payments with `enabled: false` are skipped entirely by the simulation loop — they are not summed into the monthly totals and do not affect the balance, installment, or any output — while still remaining in the list so the user can re-enable them later without re-entering the amount, month, and type. This lets a user compare "with this extra payment" vs. "without it" without losing the entry.

### Multiple extra payments in the same month

If more than one extra payment is scheduled for the same month, the calculator sums all "reduce term" amounts and all "reduce installment" amounts separately, applies the combined reduction to the balance, and — only if at least one "reduce installment" entry was included — recalculates the installment once, using the balance after all of that month's extra payments have been subtracted. This avoids any entry being silently overwritten or ignored when multiple payments land on the same month.

## Simulation loop (month by month)

For each month, starting from month 1, until the balance reaches zero or the maximum iteration safety limit is hit:

1. Calculate interest on the current balance: `interest = balance × monthly rate`.
2. Calculate the regular amortization for that month (constant for SAC, or `installment − interest` for Price).
3. Subtract the regular amortization from the balance; add the interest to the running total interest paid.
4. If there is one or more extra payments scheduled for this month, subtract them from the balance (summed by type, as described above) and, if any of them are "reduce installment" type, recompute the installment/constant amortization for the remaining months.
5. Record the balance and installment value for that month, for charting.
6. Stop when the balance is fully paid off.

## Outputs

- **Initial installment**: the first month's payment, before any extra amortization is applied.
- **Total interest**: the sum of all monthly interest amounts paid over the life of the loan.
- **Payoff time**: the actual number of months until the balance reaches zero (which can be shorter than the contracted term if any "reduce term" extra payments were made).
- **Total paid**: `down payment + financed principal + total interest` — the full amount that leaves your pocket for the property, across the entire financing.
- **Chart**: outstanding balance over time (left axis) and installment value over time (right axis), so you can see how the loan amortizes and how/when the payment changes.

## Important caveats

- The calculator assumes the **same interest rate** regardless of how much of the property is financed. In practice, some banks charge a higher rate above a certain loan-to-value (LTV) threshold (e.g. financing more than 70–80% of the property value) — always confirm the actual rate your bank offers for your specific down payment before relying on this simulation.
- Not all banks offer both SAC and Price for real estate financing; in Brazil, SAC is the default (and sometimes the only option) for most institutions, including Caixa Econômica Federal, which handles the majority of the market.
- This tool is for **educational/planning purposes only** and does not constitute financial advice. Always confirm final numbers with your bank's official amortization schedule before making a decision.