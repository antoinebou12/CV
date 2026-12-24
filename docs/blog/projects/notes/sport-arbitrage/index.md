# Sport-Arbitrage: check two sites' odds with arithmetic

> A one-page calculator that tests whether odds from two betting sites add up to an arbitrage, for readers curious about the arithmetic.

- HTML page: https://antoineboucher.info/CV/blog/projects/notes/sport-arbitrage/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/projects/notes/sport-arbitrage/index.md
- Published: 2026-11-05
- Updated: 2026-12-24
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Repository: https://github.com/AlgoETS/Sport-Arbitrage
- Created: 2024-07-04. Last activity: 2024-07-04
- Commits: 23. Stars: 1. License: MIT
- Languages: JavaScript 38%, Jupyter Notebook 33%, HTML 26%, CSS 3%



## Why it exists

Two betting sites can price the same match differently. The arbitrage question is pure arithmetic: if you take one outcome at one site and the opposite outcome at the other, can the shares be chosen so that both results pay back more than the total put in? This small page answers it for numbers you type.

It is a project from [AlgoÉTS](https://github.com/AlgoETS), the student algorithmic trading club at ÉTS, which I led: a browser page and a Python notebook with the same formulas. This page explains the software and the mathematics. It is not betting advice, and it promises no result.

## The arithmetic, step by step

*Decimal odds* `o` mean that a winning bet pays back `o` times the stake, stake included. The number `1/o` is the *implied probability*: the chance at which that bet would only break even. At one site, the implied probabilities of all outcomes add up to more than 1. The excess is the site's margin.

Say site 1 offers 2.10 on a win and 1.80 on a loss, and site 2 offers 1.75 and 2.05.

| Combination | Sum of `1/o` |
| --- | --- |
| Both at site 1: 1/2.10 + 1/1.80 | 1.0317 |
| Both at site 2: 1/1.75 + 1/2.05 | 1.0592 |
| Win at site 1, loss at site 2: 1/2.10 + 1/2.05 | **0.9640** |
| Loss at site 1, win at site 2: 1/1.80 + 1/1.75 | 1.1270 |

Only one sum `S` is below 1. To get the same payout for both results, each stake is proportional to its implied probability: `stake = total × (1/o) / S`. With a total of 1,000 dollars, that is 493.98 on the win and 506.02 on the loss. Then 493.98 × 2.10 and 506.02 × 2.05 both give 1,037.35.

The gap holds only on paper, at exactly these numbers. Change 2.05 to 1.95 and the sum is 0.989. Change it to 1.90 and it is 1.0025: the gap is gone.

Type other odds, or press the button to have two invented sites price 100 invented matches. A bar that stops short of the 1 line is a gap, and very few do.

## When the match can be a draw

The same rule then takes three odds. 2.60, 3.40 and 3.50 give S = 0.3846 + 0.2941 + 0.2857 = 0.9644, stakes of 398.79, 304.96 and 296.25, and 1,036.86 for any result.

## What works, and what does not

The page handles two or three outcomes, tests two cross-site combinations, and shows the stakes, the payout for each and the difference with the total.

- Only two fixed combinations are tried. With two outcomes, those are all the ways to mix the sites. With three there are six, and the draw from site 1 always goes with the first, the draw from site 2 with the second. So the page can miss a gap, as the example below shows.
- The "arbitrage percentage" on screen is `(1 − S) × 100`, here 3.60%. The payout relative to the total is `1/S − 1`, here 3.73%. They are close but not the same.
- Nothing validates the fields. An empty one leads to `NaN`, "not a number".
- Stakes are not rounded, and fees, limits and changing odds are ignored. The label "Guaranteed Profit" in the interface assumes every entry is accepted at the typed odds, which real sites do not promise.

### A gap the page does not see

| Site | Win | Loss | Draw | Sum at that site |
| --- | ---: | ---: | ---: | ---: |
| 1 | **2.60** | 3.00 | 3.20 | 1.030 |
| 2 | 2.45 | **3.20** | **3.55** | 1.002 |

The page tries win 1, loss 2, draw 1 (1.010) and loss 1, win 2, draw 2 (1.023), then reports that nothing was found. The best odds of each outcome, in bold, add up to 0.979. Comparing `Math.max` of the two sites for each outcome would be enough, because the highest odds always give the lowest sum. Tick the draw box in the demo to see the five bars.

## From the form to the result

**Pressing Calculate**

```text
actors: You | Page | script.js
You -> Page: Choose 2 or 3 outcomes
You -> Page: Type the odds and the total
You -> Page: Click Calculate
Page -> script.js: `calculateArbitrage()`
script.js -> Page: Reads the fields
script.js -> script.js: Adds 1/odds for each combination
script.js -> script.js: Splits the total where the sum is below 1
script.js -> Page: Writes a card for each combination below 1
Page --> You: Stakes and payouts, or "none found"
```

## How it is put together

*Diagram: Everything runs in the browser. The network is only used to fetch the stylesheet.*

There is no server, account or data collection in the code. `style.css` is in the repository but the page does not link it.

*Diagram: A card appears only for a combination whose sum of inverse odds is below 1.*

## The formulas in code

[script.js](https://github.com/AlgoETS/Sport-Arbitrage/blob/dbee18848ac988cd6f99764c3148d5e3349035b2/script.js#L32-L48)

```js
function calculateOptimalStakes(totalInvestment, odds) {
    let totalInverseOdds = 0;
    for (let i = 0; i < odds.length; i++) {
        totalInverseOdds += 1 / odds[i];
    }
    const stakes = odds.map(odd => (totalInvestment * (1 / odd)) / totalInverseOdds);
    return stakes;
}

function calculateTotalReturn(stakes, odds) {
    return stakes.map((stake, index) => stake * odds[index]);
}

function calculateGuaranteedProfit(totalInvestment, totalReturns) {
    const minTotalReturn = Math.min(...totalReturns);
    return minTotalReturn - totalInvestment;
}
```

- Lines 1: Takes the total and the list of odds of one combination.
- Lines 2-5: Adds the implied probabilities: this is `S`.
- Lines 6: Each stake is its share `(1/odd) / S` of the total.
- Lines 10-11: Multiplies each stake by its odds. All results come out equal, to rounding.
- Lines 14-17: Keeps the smallest payout and subtracts the total. A negative value would mean the combination loses.

## Run it

Nothing needs to be built. These steps follow the repository.

```bash
git clone https://github.com/AlgoETS/Sport-Arbitrage.git
cd Sport-Arbitrage
```

Open `index.html` in a browser, fill in the fields and click **Calculate**. The notebook runs the two-outcome case with sample odds written in its first cell:

```bash
jupyter notebook arbitrage.ipynb
```

Its sample is 3.93 (loss at site 1) and 1.42 (win at site 2). The sum is 0.9587, and a total of 100 splits into 26.54 and 73.46.

Any static file host can serve the page.

## Access it needs

| It uses | For | What to know |
| --- | --- | --- |
| A browser | Everything | No login, no storage in the code |
| Network to jsDelivr | Tailwind CSS 2.2.19 | Offline, the page still calculates but loses its layout |

It never places a bet or talks to a betting site. You type every number. Betting is regulated and limited by age where you live, and it carries a risk of loss and of dependence.

## Limits and lessons

There are no tests. The notebook covers only two outcomes. The lesson is that a short formula leaves out most of what happens in the real world: the arithmetic can be right while its assumptions are not.

## Where to look in the code

- [`script.js`](https://github.com/AlgoETS/Sport-Arbitrage/blob/main/script.js): the test, the split and the display.
- [`index.html`](https://github.com/AlgoETS/Sport-Arbitrage/blob/main/index.html): the form.
- [`arbitrage.ipynb`](https://github.com/AlgoETS/Sport-Arbitrage/blob/main/arbitrage.ipynb): the Python version.


