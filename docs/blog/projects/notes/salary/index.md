# Salary: compare Canadian pay from salary guides

> Python scripts and notebooks that pull pay tables out of Canadian salary guide PDFs and compare jobs by province, region and level.

- HTML page: https://antoineboucher.info/CV/blog/projects/notes/salary/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/projects/notes/salary/index.md
- Published: 2026-11-05
- Updated: 2026-12-25
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)

- Repository: https://github.com/AlgoETS/Salary
- Created: 2023-02-24. Last activity: 2026-11-26
- Commits: 50. Stars: 0. License: MIT
- Languages: HTML 51%, Jupyter Notebook 48%



## Why it exists

"What does a cloud architect earn in Montréal?" The answer often sits in a salary guide: a long PDF where a recruitment firm prints a table of jobs and pay ranges for each region. You can read one table. You cannot sort it, filter it or set two regions side by side.

Salary is a data project from [AlgoÉTS](https://github.com/AlgoETS), the student algorithmic trading club at ÉTS, which I led. Another contributor, mrBlackHat777, also has commits in it. It turns guide PDFs and federal wage tables (CSV) into data frames, then compares jobs across provinces, regions and experience levels. The README states a further goal, a model that predicts pay from region, experience and education. No such model is in the repository yet.

## Reading a range: a small example

A guide gives a range for each level. To compare two rows, take the middle of the range. These are the 2023 guide's numbers for a cloud architect in Montréal, in thousands of dollars a year:

| Level | Printed range | Midpoint |
| --- | --- | --- |
| Entry | 99.1 to 125.0 | (99.1 + 125.0) / 2 = 112.05 |
| Mid | 112.2 to 143.1 | 127.65 |
| Senior | 127.6 to 160.0 | 143.8 |

Senior divided by entry is 143.8 / 112.05, about 1.28: a senior midpoint about 28% above the entry one. A *median* does the next step. It sorts many midpoints and takes the one in the middle, so one odd value cannot drag it far.

## What works today

| Piece | What it does | State |
| --- | --- | --- |
| 2023 and 2024 extraction scripts | Read a guide with PyPDF2, track province and region, save a pickle | Produce files, with parsing errors (below) |
| `src/pdf.py` | Earlier PyMuPDF experiment that tags text by font size | Experiment |
| `src/wages_in_time.py` | Combines the Job Bank wage files of 2012 to 2022 | Written for an older Polars version |
| `src/stackoverflow_scraper.py` | Reads the 2022 Stack Overflow survey salary table | Small and separate |
| Notebooks in `sandbox/` | Rank jobs, filter engineering and Québec, compare regions | Saved outputs |
| `api/app.py` | Meant to serve the 2023 and 2024 data as JSON | Two routes that answer with an error (below) |
| Salary prediction model | The README's goal | Not written |

## From a PDF page to a table

**Extracting the 2023 guide**

```text
actors: You | Script | PDF guide | Pickle file
You -> Script: Run the 2023 scraper
Script -> PDF guide: Extract text page by page
PDF guide --> Script: Lines of lower-case text
Script -> Script: Remember the province and region seen
Script -> Script: Split each line into job and numbers
Script -> Pickle file: Save one row per job
You -> Pickle file: Open it in a notebook
Pickle file --> You: Data to sort and compare
```

## How it is put together

There is no central program. Each script reads files from `data/`, writes a pickle (a saved Python object), and the notebooks and the API read those pickles.

*Diagram: The pickle files are the meeting point: scripts write them, notebooks and the API read them.*

## Splitting a line of text

PDF text has no table cells. A row arrives as one string, such as `administrative assistant 43.6 - 56.4 49.9 - 61.3 55.2 - 66.7`. This code cuts it back into a job and three ranges.

[src/pdf_salary_scraper_2023_1.py](https://github.com/AlgoETS/Salary/blob/40b10f4d6a2a6670400b960c2476d9b7e494eaa1/src/pdf_salary_scraper_2023_1.py#L54-L81)

```python
regex = r"^(\D+)(.*)$"

# Extract job title
match = re.match(regex, line)
job_title = match.group(1).strip()

# Split remaining numbers
numbers = match[2]

# 14.25 - 18.0 16.0 - 21.0 18.0 -21.0
pattern = r'(\d+\.\d+)\s*-\s*(\d+\.\d+)'

# Find all matches of the pattern in the line
numbers = re.findall(pattern, numbers)

if len(numbers) == 3:
    entry_range = numbers[0][0] + "-" + numbers[1][1]
    mid_range = numbers[1][0] + "-" + numbers[1][1]
    senior_range = numbers[2][0] + "-" + numbers[2][1]
elif (len(numbers) == 4):
    continue
#print(f"job: {job_title}, entry: {entry_range}, mid: {mid_range}, senior: {senior_range}")
data['job'].append(job_title)
data['entry'].append(entry_range)
data['mid'].append(mid_range.strip())
data['senior'].append(senior_range.strip())
data['province'].append(current_province)
data['region'].append(current_region)
```

- Lines 1: The pattern splits at the first digit: letters on the left, numbers on the right.
- Lines 4-5: The left part is the job title.
- Lines 8: The right part is everything that follows.
- Lines 11: A range is two decimal numbers around a dash, with or without spaces.
- Lines 14: All the ranges found in the line, in order.
- Lines 16-19: Three ranges mean entry, mid and senior. Line 17 is wrong: it ends the entry range with the second range's high.
- Lines 20-21: Lines with four ranges are skipped.
- Lines 23-28: Adds the row. With fewer than three ranges, the previous line's values are used again.

Line 17 matters. On the Montréal cloud architect row, the entry range becomes 99.1 to 143.1. Its midpoint is 121.1 instead of 112.05, about 8% too high.

Try that row yourself, with and without the mistake. Then remove a range or put a digit in the job title.

Most of these failures are silent. The script prints nothing when it skips a row or repeats the previous one, so the table looks complete. Counting the ranges found on each line would catch both.

The repository keeps a result of each kind, which makes the mistake easy to see:

| Saved file | Entry range for that row | Who reads it |
| --- | --- | --- |
| `salary_guide.pkl` | 99.1 to 143.1, wrong | Nobody |
| `salary_guide_2023.pkl` | 99.1 to 125.0, as printed | The notebooks and the API |

All 18,605 rows of the first file have an entry range that ends where the mid range ends. The second script, `pdf_salary_scraper_2023_2.py`, takes the three ranges as they come and does not have the problem. Both scripts write to the same name, `salary_guide_2023.pkl`, so running the first one replaces the good file with a wrong one.

## What a second reading of the 2023 guide shows

The repository also keeps the raw text of the 2023 guide, which the README credits to Randstad, in `sandbox/output/output.txt`. Reading it with the table headers kept, instead of assuming every row is entry, mid and senior, gives cleaner figures. The article [What a Canadian salary guide says once the tables are read correctly](https://antoineboucher.info/CV/blog/posts/salary-guide-2023-results/) tells that analysis with more context. All amounts are thousands of dollars a year, as medians of range midpoints.

| Count | Rows |
| --- | --- |
| Rows with salary ranges | 19,387 |
| In entry, mid and senior tables | 17,915 |
| In tables by years of experience | 760 |
| In tables by company revenue | 677 |
| Exact duplicates (same job, region and province) | 3,607 |
| Broken ranges | 3 |
| Clean job and region rows left | 14,305 |

At least 35 rows fit none of these three kinds of table. The 1,437 rows from the experience and revenue tables are finance and HR roles. Read as entry, mid and senior, they turn a chief financial officer of a very large company (594.1k at the top) into a "senior" salary. Among the clean rows, 1,242 are hourly rates, so they stay apart from the 13,063 yearly ones, which cover 371 jobs in 57 regions.

The median midpoint is 66.2k at entry, 75.9k at mid level and 86.8k at senior level. For the median job, senior pay is 1.30 times entry pay.

![Horizontal bar chart of median mid-level pay by job family: technologies 97.2k, engineering 81.8k, marketing 81.7k, human resources 76.5k, manufacturing 75.3k, sales 64.7k, healthcare 57.0k, business support 54.8k, customer experience 54.8k](https://antoineboucher.info/CV/blog/projects/notes/salary/images/pay-by-job-family.svg "Median mid-level pay by job family in the 2023 guide.")

![Horizontal bar chart of median mid-level pay by province, from Alberta at 85.2k to Prince Edward Island at 70.3k](https://antoineboucher.info/CV/blog/projects/notes/salary/images/pay-by-province.svg "By province. The job mix differs between provinces, so compare the same job before drawing conclusions.")

Comparing one job across cities removes that mix. A mid-level full stack developer is at 112.4k in Montréal, 120.2k in Greater Toronto, 115.1k in Greater Vancouver and 111.7k in Calgary. A mid-level help desk analyst is at 61.6k in Montréal against 78.7k in Greater Toronto.

![Grouped bar chart of mid-level pay for seven tech roles in Montréal, Greater Toronto, Greater Vancouver and Calgary](https://antoineboucher.info/CV/blog/projects/notes/salary/images/tech-pay-by-city.svg "Seven tech roles in four metro areas. Developer pay is close across cities; help desk pay is not.")

Among jobs listed in at least 25 regions, the highest mid-level medians are director of operations (190.4k), e-commerce director (159.7k) and construction director (153.6k). In technology, IT director leads (151.8k), then technical lead (143.1k).

## A trap in the comparison notebook

`sandbox/compare_2023_to_2024.ipynb` shows 713k as the top "receptionist (bilingual)" salary for both years. The 2023 value comes from one broken row. The 2024 one appears because the notebook's 2024 lists read their senior value from the 2023 frame. The 2024 guide is also in French and the 2023 one in English, so jobs cannot be matched by title.

![Notebook bar chart of maximum salaries in 2023 and 2024, with 713k for both years at senior level](https://antoineboucher.info/CV/blog/projects/notes/salary/images/notebook-max-salaries.png "Both senior bars show the same outlier, the 2024 one because of a copy and paste.")

A chart is only as good as the parsing under it. A value that large is a reason to open the PDF.

## Run it

These steps come from the repository. I did not run them again for this page. Start from the root, since scripts use paths such as `data/pdf/2023_salary_guide.pdf`.

```bash
pip install -r requirements.txt
python src/pdf_salary_scraper_2023_2.py
jupyter notebook
```

`requirements.txt` lacks PyMuPDF, Polars and BeautifulSoup, which some scripts import. The README also names two scripts that do not exist under those names. For the API:

```bash
cd api
uvicorn app:app --reload
```

Start it from `api/`: it reads the pickles through `../data`. Both data routes then need one repair. The saved object is a plain Python dictionary, and the code asks it for `to_json`, which only a data frame has. Wrapping it in `pd.DataFrame(...)` first is enough. The Docker and Vercel files disagree with that layout (the Dockerfile calls `unicorn`, Compose maps another port), so expect to fix them before hosting.

## Access it needs

| It uses | For | What to be careful about |
| --- | --- | --- |
| Local files in `data/` | Guides, wage tables, results | The repository is large |
| Pickle files | Sharing data between steps | Loading a pickle can run code. Only load files you trust or built |
| Network | The Stack Overflow scraper | One public page |
| An HTTP port | The API | No login, and any website may call it (CORS is open) |

The salary guides belong to the firms that published them. Read their terms before you reuse their tables.

## Where to look in the code

- [`src/pdf_salary_scraper_2024_1.py`](https://github.com/AlgoETS/Salary/blob/main/src/pdf_salary_scraper_2024_1.py): the 2024 extraction.
- [`src/wages_in_time.py`](https://github.com/AlgoETS/Salary/blob/main/src/wages_in_time.py): wages over time. It annualizes hourly pay with 40 × 45 hours in one function and 45 × 45 in another.
- [`src/analyse.py`](https://github.com/AlgoETS/Salary/blob/main/src/analyse.py): ranking and comparison helpers.
- [`data/csv/README.md`](https://github.com/AlgoETS/Salary/blob/main/data/csv/README.md): the wage columns.


