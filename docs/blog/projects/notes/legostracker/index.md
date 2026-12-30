# LegosTracker: track LEGO set prices over time

> A scraper, a catalog export and notebooks that record how LEGO set prices move over the years, for collectors and data learners.

- HTML page: https://antoineboucher.info/CV/blog/projects/notes/legostracker/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/projects/notes/legostracker/index.md
- Published: 2026-11-05
- Updated: 2026-12-29
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Repository: https://github.com/AlgoETS/LegosTracker
- Created: 2024-02-27. Last activity: 2026-11-26
- Commits: 15. Stars: 1. License: MIT
- Languages: Jupyter Notebook 99%, Python 1%



## Why it exists

A LEGO set leaves the store and keeps a price. Some sets cost more on the second-hand market years later, others less. To see that, you need two things: a list of what exists, and the price of each set at different dates.

LegosTracker is a data project from [AlgoÉTS](https://github.com/AlgoETS), the student algorithmic trading club at ÉTS, which I led. It takes the list from the Rebrickable catalog exports and the prices from the BrickEconomy website, then explores them in notebooks. It is for collectors and for people learning data science on a friendly subject. The article [Economics of LEGO Sets with Data Science](https://antoineboucher.info/CV/blog/posts/economics-lego-data-science/) tells the story with charts. Nothing here says what a set will be worth.

## The catalogue, table by table {#catalog}

The catalogue is a real database: 12 tables and more than a million rows. Nine of them answer most questions.

*Diagram: The nine main tables, with their number of rows. A line that ends in a fork means many rows on that side.*

A set does not list its bricks directly. It has an **inventory**, and the inventory has one line per kind of part and colour. The detour exists because LEGO sometimes changes what is in the box: 1,057 sets have more than one inventory.

### One question, followed through the tables

Which colours make the Galaxy Explorer, the blue spaceship of 1979? Start at `sets`, go through `inventories` to `inventory_parts`, then look up the names in `colors`:

```sql
SELECT c.name, SUM(p.quantity) AS pieces
FROM sets s
JOIN inventories i     ON i.set_num = s.set_num AND i.version = '1'
JOIN inventory_parts p ON p.inventory_id = i.id AND p.is_spare = 'f'
JOIN colors c          ON c.id = p.color_id
WHERE s.set_num = '497-1'
GROUP BY c.name
ORDER BY pieces DESC;
```

I asked the same question for the 2022 version of the ship, set 10497:

| | 1979, set 497 | 2022, set 10497 |
| --- | ---: | ---: |
| Most common colour | Light grey, 136 | Light bluish grey, 515 |
| Second | Blue, 134 | Blue, 285 |
| Third | Transparent red, 17 | White, 124 |
| Loose parts | 322 | 1,234 |
| Astronauts | 4, of 5 parts each | 4, of 5 parts each |
| Total | **342** | **1,254** |

The totals are the numbers printed in the catalogue for the two sets, 342 and 1,254. They only match once you add the figures, which live in another table. Forget them and every set with people in it looks incomplete.

## Following a price: a small example

The history file of set 001-1, released in 1965, holds 67.50 Canadian dollars on 28 June 2016 and 108.00 on 22 March 2018.

- The change is 108 / 67.5 = 1.60, so 60% more.
- Those dates are about 1.73 years apart. The steady yearly rate that gives the same result is 1.60 to the power 1 / 1.73, about 1.31, or 31% a year.
- The *log return* is ln(1.60), about 0.47. Data work often uses it because log returns add up: two steps in a row are just their sum.

Two points make a rate, not a trend. The choice of points also changes the answer. The same file holds other values for the same period, always dated June 1 or December 1: 266.51 in June 2016 and 370.14 in June 2018. With those, the change is 39% and not 60%. The regular dates look like the site's estimates, the odd ones like sales. The project keeps every point it can find, and the reader has to ask what each one is.

## What works today

| Piece | What it does | State |
| --- | --- | --- |
| `brickeconomy.py` | Saves each set's value history and detail panels | Depends on the site's current HTML |
| `general.ipynb` | Charts counts from the Rebrickable tables | Works on the saved export |
| `analyse.ipynb` | Cleans prices, fits models, draws price bands | Models one set, 001-1 |
| `price.ipynb` | Updates the values of a personal collection file | Reads only the first table of a search page |

The scraped data covers nine sets. There is no requirements file; dependencies come from `!pip install` cells. I did not run the scraper for this page, so I cannot say whether the site still has the same layout.

## From a set number to a CSV file

**Scraping one set**

```text
actors: You | Scraper | BrickEconomy | CSV files
You -> Scraper: Put set numbers in `set_list.txt`
Scraper -> BrickEconomy: Searches the number in a visible browser
BrickEconomy --> Scraper: A list of matching sets
Scraper -> BrickEconomy: Opens the matching page
BrickEconomy --> Scraper: Page with chart data in a script
Scraper -> Scraper: Extracts the dated rows
Scraper -> CSV files: Writes the history file
Scraper -> CSV files: Appends the set details
CSV files --> You: Data for the notebooks
```

The happy path is short. The full one has three other exits, and two of them surprise:

*Diagram: What the script does for each set number. One missing link ends the whole run.*

- A search with **no link** stops everything. The sets already read are saved, and the ones after it are never tried.
- A link to **another set** is skipped without a message, so a missing file can mean a wrong number.
- Only some pages have the **second block** of prices. Of the nine sets in the repository, one does.

## How it is put together

*Diagram: Prices come from a website and the catalog from a download. The two meet only in the notebooks.*

`brickeconomy.ipynb` holds the same scraper as the script, with the install commands.

One class does the work, and four small ones describe what it brings back:

*Diagram: The five classes of brickeconomy.py.*

`HistoryEntry` and `NewEntry` become rows in the price files. `LegoSet` becomes one line in `lego_sets.csv`, with its panels packed inside as lists of names and values. Keeping them as names and values means a new line on the website needs no new code, but it also means every price in those panels stays a piece of text until a notebook cleans it.

## Reading the data behind a chart

The page draws its price chart with JavaScript, so the numbers sit inside a script as `data.addRows([...])`. The scraper reads that text instead of the picture.

[brickeconomy.py](https://github.com/AlgoETS/LegosTracker/blob/c24d7e7693e838f9fd3888dd566926e7dea1fd7d/brickeconomy.py#L99-L123)

```python
pattern = r"data\.addRows\((\[.*?\]\));"
matches = re.findall(pattern, desired_script_content, re.DOTALL)
if matches:
    history_data = matches[0].replace("\n", "").replace("null", "'null'")

    history_entries = []
    pattern_date = re.compile(r"new Date\((\d+), (\d+), (\d+)\), (\d+\.?\d*), '([^']*)', '([^']*)'(?:, '([^']*)')?(?:, '([^']*)')?")

    for match in pattern_date.finditer(history_data):
        year, month, day = map(int, match.groups()[:3])
        month += 1
        date = datetime(year, month, day)
        value = match.group(4)
        currency_value = match.group(5)
        status = match.group(6) if match.group(6) else None
        description = match.group(7) if match.group(7) else None
        history_entries.append(
            HistoryEntry(
                date=date,
                number=value,
                tooltip=currency_value,
                annotation=status,
                annotationText=description,
            )
        )
```

- Lines 1: Finds the block of rows that feeds the chart.
- Lines 2: `DOTALL` lets the match cross line breaks.
- Lines 4: Removes line breaks and quotes `null`, so the next pattern can read it.
- Lines 7: One row: a JavaScript date, a number, two texts and two optional texts.
- Lines 10-11: JavaScript counts months from 0. Without the added 1, every price would land a month early.
- Lines 13-14: The plotted number and its label, such as `C$67.50`.
- Lines 17-25: Each row becomes a `HistoryEntry`. Pydantic checks the types: a text that is not a number raises an error.

If the page has a second block, the scraper saves it too, with four price lines. The notebooks label them lowest, medium, above average and highest.

## What the notebooks do with it

`analyse.ipynb` draws three kinds of curve from the history of set 001-1:

- A **linear regression** fits one straight line through the points, then extends it to 2030.
- A **gradient boosting** model adds many small decision trees. It follows the past closely, but beyond the last date a tree can only repeat a value it already saw.
- A **Monte Carlo** run draws random future steps from the average and spread of past log returns. It runs five paths over three days here.

![Notebook chart of set 001-1: a blue history line that jumps back from 2023 to 1974, and at the far right a red and grey spike up to 5,800](https://antoineboucher.info/CV/blog/projects/notes/legostracker/images/monte-carlo.webp "Output saved in the notebook. The blue line goes back in time, which is the clue.")

This chart hides a mistake that a table would not show. The file lists the odd dates first and the regular ones after, so it is not in date order. The simulation measures the step from each row to the next, and one of those steps goes from 597.24 in December 2023 back to 8.31 in December 1974. Its log return is ln(8.31 / 597.24), about -4.27, as if the set had lost 99% of its value overnight. Sorting the rows by date first brings the spread of the steps from 0.65 down to 0.41. The notebook does sort them, two cells later.

These are exercises in how each method behaves, not forecasts. One set and 79 points of two different kinds cannot support more. Two details to know: the notebook renames the `C$` values to "USD Value" without converting them, and it treats unevenly spaced points as if they were regular daily steps.

The straight line is the easiest to test. Here are the 79 points, in groups. Tick and untick them, and watch where the line lands in 2030.

The forecast depends on which rows you trust more than on the method. The [article on this project](https://antoineboucher.info/CV/blog/posts/economics-lego-data-science/) explains where each group comes from.

## Run it

These steps come from the repository. I did not run them again for this page.

```bash
pip install playwright pydantic aiohttp pandas matplotlib seaborn scikit-learn
playwright install
python brickeconomy.py
```

The script writes its CSV files in the current folder, but the notebooks read them from `data/`, so move them first. Then open `jupyter notebook`. `price.ipynb` also needs `requests` and `beautifulsoup4`.

## Access it needs

| It uses | For | What to be careful about |
| --- | --- | --- |
| Network to BrickEconomy | Prices | Read the site's terms, and keep requests few |
| A visible Chromium window | The scraper | It will not run as is on a server without a screen |
| Local CSV files | Data and results | `lego_sets.csv` is emptied at every start |
| `mycollection.csv` | Your own sets and purchase prices | It is personal. Keep your copy out of a public repository |

No account and no key are needed.

## Limits and lessons

A scraper is tied to page selectors: when a search returns no link, the script stops with an error. The catalog files are a dated snapshot, and no script refreshes them.

## Where to look in the code

- [`analyse.ipynb`](https://github.com/AlgoETS/LegosTracker/blob/main/analyse.ipynb): cleaning, models and price bands.
- [`general.ipynb`](https://github.com/AlgoETS/LegosTracker/blob/main/general.ipynb): the catalog tables.
- [`price.ipynb`](https://github.com/AlgoETS/LegosTracker/blob/main/price.ipynb): the collection update.
- [Exploring the data of LEGO history](https://github.com/hevalhazalkurt/exploring_the_data_of_LEGO_history), cited in the README.


