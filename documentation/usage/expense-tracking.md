---
title: Expenses
description: Set a budget, track what you spend in any currency, split costs and settle up
---

# Expenses

The **Expenses** tab of a trip shows what it costs, against your budget.

<Shot name="expenses" alt="The Expenses tab, with the budget, a bar for each category, each currency and a table of expenses" />

## Set a budget

Choose **Edit Trip** and enter an amount and a currency. All totals are shown in that currency.

## Add an expense

The cost of a booking or an activity is added by itself. For everything else, choose **Add Expense**. It needs a
name and an amount, and you can attach a receipt.

Once there is an amount, **Paid by** says which traveler paid. It is optional, and you can also set it with the cost of a
booking. You need it to [settle up](#settle-up).

Select a column heading to sort the table, or filter it by name, notes or category. **Download CSV** saves it for a
spreadsheet.

## Split it

Turn on **Split expense** to say who the cost is for. Surmai divides it equally between the travelers of the trip, and
you can change each share. The shares have to add up to the amount.

<Shot name="split-expense" width="520px" alt="An expense of 90 dollars that Maya paid, split into 30 dollars for each of three travelers" />

An expense that everyone shares in the same way does not need this. Settling up takes care of those.

## Settle up

**Settle up** works out who owes whom. The button is there when the trip has two or more travelers.

<Shot name="settle-up" alt="Settle up, with shares of 40, 40 and 20 percent, what each traveler should pay and paid, and two payments that make it even" />

- **Split evenly** gives everyone the same share.
- **Percentages** lets you decide. They have to add up to 100%, and **Use the remaining** fills in the last one. Someone
  who doesn't pay, such as a child, gets 0%.
- **Who pays whom** lists the payments that make it even, and keeps them few.

An expense that is [split](#split-it) keeps its split, and the shares are for everything else. That is why someone at 0%
can still owe a little: it says so under their name.

Changing the shares changes nothing in the trip. They are not saved, and go back to even when you leave the **Expenses**
tab.

### Expenses without a payer

Surmai leaves these out and says how many there are. Select **Choose payers** to say who paid, one by one, or for all the
others at once.

<Shot name="settle-up-payers" alt="The list of expenses without a payer. Alex is chosen for the travel insurance, and two others are still open" />

The report counts what you choose right away. To keep it, save the payers: they are stored with the expenses, for
everyone on the trip. If you can only view the trip, you can try payers out but not save them.

### Share the result

**Download PDF** makes a report to send to the others, who don't need an account. **Download CSV** has the same for a
spreadsheet.

<Shot name="settle-up-report" single width="480px" alt="The report as a PDF, with who pays whom, a row for each traveler and all expenses" />

Surmai doesn't move money or keep track of who has paid back.

## Other currencies

Enter an amount in the currency you paid in. The table shows it converted, with the original below it.

Your server gets the rates from [ExchangeRate-API](https://www.exchangerate-api.com) once a day. They are close, not
exact: your bank uses its own. If a currency has no rate, Surmai says so and leaves those expenses out of the total and
out of [settling up](#settle-up).
