# Following the price of a 1965 LEGO set with Python

> I scraped resale prices for a 1965 LEGO gears set and fitted a line to them, then looked closely at what the data points were.

- HTML page: https://antoineboucher.info/CV/blog/posts/economics-lego-data-science/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/posts/economics-lego-data-science/index.md
- Published: 2024-05-30
- Updated: 2026-12-24
- Tags: LEGO, Data Science, Pandas, Scraping, Playwright
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)



I collect LEGO and I write Python, so sooner or later I was going to ask what an old box is worth and whether a model could follow its price. I built a scraper, picked a set of gears from 1965 and drew a trend line to 2030. The line is easy to draw. Finding out what the points under it represent took longer, and it changed how I read the chart.

## A catalogue that keeps growing

I started with [Rebrickable](https://rebrickable.com/downloads/), which publishes its whole catalogue as CSV files: sets, themes, parts, colours. Counting sets by year takes one line of pandas.

![Bar chart of LEGO sets per year from 1949 to 2024, rising from a few dozen to more than 1,100](https://antoineboucher.info/CV/blog/posts/economics-lego-data-science/images/sets-by-year.png "Sets released per year in the Rebrickable catalogue. 2024 was still in progress.")

The count climbs from the late 1990s and passes 1,000 a year around 2020. Star Wars is the largest theme by far, with about 900 sets, ahead of Friends at a little under 600. The boxes get bigger too: the average set hovered around 100 pieces for decades and reached 300 in 2023.

A catalogue says what exists. It has no idea what people pay for a sealed box thirty years later.

## The prices were hiding in a script

[BrickEconomy](https://www.brickeconomy.com) estimates exactly that, set by set, with a price history drawn as a chart. There is no table to copy. The points are written into a script inside the page, ready for Google Charts to draw.

![Browser source view of a page script, with rows of dates and prices in Canadian dollars passed to a chart](https://antoineboucher.info/CV/blog/posts/economics-lego-data-science/images/price-history-script.png "The price history of a set, inside the script that draws its chart.")

So I wrote a small scraper with Playwright. It opens the page in a real browser, reads the script tags and parses the rows. That is slower than a plain request, but it sees the page as a visitor does. I ran it on nine old sets and saved the results as CSV files.

## Forty-three pieces from 1965

Set 001-1 is called Gears. It came out in 1965 under the Samsonite brand, with 43 pieces and a retail price of 6.68 Canadian dollars. Its history is long, which made it a good candidate for a model.

![BrickEconomy page for set 001 LEGO Samsonite Gears, with scattered sale prices, a value of C$265.03 and a retail price of C$6.68](https://antoineboucher.info/CV/blog/posts/economics-lego-data-science/images/set-001-1-page.png "The page for set 001-1.")

My script stripped the currency symbols and renamed the column "USD Value". The site had been showing me Canadian dollars all along. The label is still wrong on my charts.

Then came the model, a plain linear regression of value against date:

```python
X = df_0011['Date'].map(pd.Timestamp.toordinal).values.reshape(-1, 1)
y = df_0011['USD Value'].values
model = LinearRegression().fit(X, y)
```

![Scatter plot of set 001-1 values with a red regression line and a green dashed projection to 2030](https://antoineboucher.info/CV/blog/posts/economics-lego-data-science/images/set-001-1-regression.png "The trend for set 001-1. The axis says USD, the values are Canadian dollars.")

The line gains about C$6.60 a year and reaches roughly C$379 at the end of 2030. It explains 60% of the variation. It also claims that the set was worth minus C$56 the year it came out, which is a good reminder of what a straight line knows about toys.

The 60% needs a word. Imagine guessing the same average price for every date and adding up the squares of your errors. Using the line instead removes 60% of that total. It says how close the line passes to the points it was given. It says nothing about whether those points are right, or about any year after the last one.

## What the points really were

Looking at the file again, two things bother me more than the line.

The first is the last point, the highest one on the chart, at C$622.66. It is dated August 2024, and I had scraped the page in February. The row is marked "Estimate": it is the site's own forecast, and I had fed it to my model as if somebody had paid it.

The second is the spacing. From 1974 to 2006 there is exactly one value per year, always on the first of December. Real sales of a rare box do not keep such a schedule. Those points look like estimates too, so my regression was largely describing somebody else's model.

From 2007 the calendar has two dates a year, June 1 and December 1. The same file also holds a few values on ordinary days, and those are the ones that look like sales. Put side by side, the two kinds don't tell the same story:

| On the regular calendar | On an ordinary day nearby |
| --- | --- |
| June 1, 2016: C$266.51 | June 28, 2016: C$67.50 |
| June 1, 2018: C$370.14 | March 22, 2018: C$108.00 |
| December 1, 2019: C$403.92 | January 22, 2020: C$202.50 |
| December 1, 2020: C$270.35 | January 21, 2021: C$243.00 |

In June 2016 the value on the calendar was about four times the other one, less than a month apart. The gap narrows later. Two more ordinary days, both in late 2023, simply repeat the C$597 the site showed me in February, so even that column needs a second look. The file doesn't say what shape each box was in, so I can't say which column is closer to the truth. I can say that one line through both is an average of two different things.

Here are the 79 points behind my chart, sorted by where they seem to come from. Untick a group and watch 2030 move.

The calculation is right every time. All 79 points promise C$379 for 2030. The seven ordinary days alone promise C$500, and adding the three rows that repeat C$597 nearly doubles that, to C$989. None of these numbers is a forecast of anything except the rows I chose.

The mixture set one more trap, further down in the notebook. The file lists the ordinary days first and the calendar after, so its rows are not in date order. A regression line doesn't mind, because it looks at each point alone. [A simulation of future prices](https://antoineboucher.info/CV/blog/posts/predicting-stock-prices-monte-carlo/) does mind: mine measured the step from each row to the next, and one step went from C$597.24 in 2023 back to C$8.31 in 1974. The [project page](https://antoineboucher.info/CV/blog/projects/notes/legostracker/) shows what that did to the chart.

The current value is just as fragile. My February file says C$597. On the page I captured for the article, the same sealed set is worth C$265. The set had not changed. The estimate had.

## If I did it again

I would keep only the rows with irregular dates, the ones that look like sales, and accept having about ten points instead of eighty. That is too few to draw a line to 2030: on the seven ordinary days, it also says the set was worth minus C$1,442 in 1965. I would store the currency beside each amount, and scrape the same page every month, since the movement of the estimate tells more about the method than any single reading. A few range checks, like the ones I ran on [a salary guide](https://antoineboucher.info/CV/blog/posts/salary-guide-2023-results/), would flag the odd rows first. And I would leave set 001-1 out of my retirement plans.

*Diagram: Two questions to ask each row before it reaches the model.*

The notebooks and the scraper are in [LegosTracker](https://antoineboucher.info/CV/blog/projects/notes/legostracker/). The catalogue charts were inspired by a [project on the history of LEGO](https://github.com/hevalhazalkurt/exploring_the_data_of_LEGO_history), and an earlier version of this article ran on [Medium](https://medium.com/@antoine.boucher012/economics-of-lego-sets-with-data-science-a4ca07d613fb).

