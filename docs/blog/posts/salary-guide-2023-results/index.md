# What a Canadian salary guide says once its tables are read right

> My script turned company size into seniority and a receptionist into the best-paid job in Canada. What 14,305 clean rows say.

- HTML page: https://antoineboucher.info/CV/blog/posts/salary-guide-2023-results/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/posts/salary-guide-2023-results/index.md
- Published: 2026-11-05
- Updated: 2026-12-25
- Tags: Python, AlgoETS, Data Analysis, Salaries
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)



According to the first charts from our [Salary project](https://antoineboucher.info/CV/blog/projects/notes/salary/), the highest salary in Canada belonged to a bilingual receptionist in Simcoe County, at $713,000 a year. The project pulls a recruitment firm's 2023 guide out of its PDF to compare jobs from one region to another. I went back to the extracted text to find out where that number came from, and found a larger mistake underneath.

## The receptionist and the CFO

The receptionist was quick to solve. The senior range for that row reads "63.1 - 713.0", in thousands, and the original was probably 71.3. A decimal point had moved.

The next suspicious row was a chief financial officer at $594,100, labelled "senior". That number was correct. The label was not. In most of the guide, a job has three columns for entry, mid and senior level. In the finance section, the three columns are company sizes: 10 million, 100 million and 1,000 million dollars in revenue. My script had assumed three columns always meant three levels of experience, so running a bigger company had become having more seniority.

Here is that row, in thousands of dollars, read both ways:

| | First column | Second column | Third column |
| --- | --- | --- | --- |
| Printed range | 172.6 to 296.8 | 250.7 to 430.1 | 346.3 to 594.1 |
| What my script understood | Entry level | Mid level | Senior level |
| What the header says | $10 million in revenue | $100 million | $1,000 million |

Of 19,387 rows, 677 were priced by company revenue, and 760 more, in finance and human resources, had four columns for 1, 3, 5 and 10 years of experience. My single kind of table was the wrong assumption for more than 1,400 rows.

## Fourteen thousand rows left

Two other problems came out during the cleanup. The industrial support jobs, such as pickers, labourers and drivers, are quoted per hour, so an annual salary of 75 (thousand) sat in the same column as a wage of 22 (dollars). And 3,607 rows repeated a job already listed for the same region.

I started again from the 19,387 rows, with the column headers kept beside each one, and took out what could not be compared:

| What I took out | Rows | Rows left |
| --- | --- | --- |
| Tables by company revenue | 677 | 18,710 |
| Tables by years of experience | 760 | 17,950 |
| Rows that fit none of the known tables | 35 | 17,915 |
| Jobs repeated for the same region | 3,607 | 14,308 |
| Broken ranges | 3 | 14,305 |

Of the 14,305 that remain, 1,242 are hourly and stay apart from the yearly ones, which cover 57 regions. Every figure below is a median of range midpoints, so a range of 75 to 90 counts as 82.5.

A median is the value in the middle once everything is sorted. Take five salaries of 60, 70, 80, 90 and 713. Their average is 203, a figure nobody in the group earns. Their median is 80. With a median, one misplaced decimal point can no longer drag a whole province upward.

Drag the wrong salary back toward the others and watch the two figures.

The median does not repair the mistake. It keeps one bad row from spreading into every figure, and the row still has to be found, which is what the last section is about.

## Technology pays best, and the steps are regular

![Horizontal bar chart of median mid-level pay by job family, technology first at 97.2k](https://antoineboucher.info/CV/blog/posts/salary-guide-2023-results/images/pay-by-job-family.svg "Median mid-level pay by job family, 2023 guide.")

Technology comes first at $97,200 for a mid-level job, about $15,000 above engineering and marketing. Customer experience and business support close the list at $54,800.

The regularity surprised me more than the ranking. For the median job, senior pay is 1.30 times entry pay, and 80% of jobs fall between 1.22 and 1.36. The guide seems to apply roughly the same ladder to everyone, which is worth knowing before reading anything into the progression of one particular job.

## Comparing cities means fixing the job

![Horizontal bar chart of median mid-level pay by province, from Alberta at 85.2k to Prince Edward Island at 70.3k](https://antoineboucher.info/CV/blog/posts/salary-guide-2023-results/images/pay-by-province.svg "Median mid-level pay by province, 2023 guide.")

By province, Alberta leads at $85,200 and Québec sits near the bottom at $71,400. I do not trust that chart much. Each region lists its own set of jobs, and Québec has 16 regions, most of them far from Montréal. The chart mostly compares lists of jobs.

Holding the job constant gives a fairer picture.

![Grouped bar chart of mid-level pay for seven tech roles in four metro areas](https://antoineboucher.info/CV/blog/posts/salary-guide-2023-results/images/tech-pay-by-city.svg "Mid-level midpoints for seven tech roles in four metro areas, 2023 guide.")

For developers and architects, Montréal, Toronto, Vancouver and Calgary are within about 10% of each other. A mid-level full stack developer is quoted at $112,400 in Montréal and $120,200 in Greater Toronto. DevOps is even highest in Montréal, at $110,000. The gap opens in support work: a help desk analyst is at $61,600 in Montréal and $78,700 in Greater Toronto, or 22% less.

These are the ranges a recruitment firm advertises, and actual paycheques can differ.

## Keep the header with the number

The repair costs almost nothing: store the column header with every value, and translate it to "senior" only when the header says so. Add a unit for each job family and a warning when the top of a range is more than three times the bottom, and both the receptionist and the CFO are caught on the first run.

*Diagram: The CFO is caught by the first question. The receptionist is caught by the last, with a top more than eleven times the bottom.*

Why three times? I counted. The saved 2023 file holds 18,592 rows, so 55,776 ranges. In the middle one, the top is 1.32 times the bottom. The widest look like this:

| Range | Printed, in thousands | Top divided by bottom |
| --- | --- | --- |
| Bilingual receptionist, Simcoe County, senior | 63.1 to 713.0 | 11.3 |
| Superintendent, Montréal, senior | 80.0 to 180.0 | 2.25 |
| Chief financial officer, Estrie, first column | 140.0 to 263.8 | 1.88 |

A limit of three leaves plenty of room above the honest ranges and flags one range out of 55,776. Two more tests, as short as this one, find two other oddities: a range that starts at 0.0, and one that runs backwards, from 37.5 to 37.2.

I have left the 2024 guide aside for now. Its entry-level ranges are unreliable in the saved data, and it is in French while the 2023 edition is in English, so the job titles have to be matched before anyone can say how pay moved in a year.

Three short tests are enough to find the rows that could have fooled me. The same care applies to [the price history of a LEGO set](https://antoineboucher.info/CV/blog/posts/economics-lego-data-science/), where two kinds of rows had been mixed in one file.

