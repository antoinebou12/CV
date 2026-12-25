# Two generations of my reverse proxy, and what the review found

> From Caddy on a ten-cents-a-day EC2 instance to a VPS built with Terraform and Ansible, and what I learned by reviewing my own deployment.

- HTML page: https://antoineboucher.info/CV/blog/posts/reverse-proxy-infrastructure/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/posts/reverse-proxy-infrastructure/index.md
- Published: 2026-10-22
- Updated: 2026-12-24
- Tags: Caddy, Terraform, Ansible, AWS, CloudWatch
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)



My personal sites sit behind one small server running Caddy. I have built it twice: first by hand on AWS, with a nightly pipeline to tell me who was visiting, then as code, with Terraform and Ansible. The second version is much better, and when I sat down to review it I still found that its safety checks ran too late to protect anything.

## Ten cents a day on AWS

In the spring of 2024 I wanted a public entry point for my sites, and I wanted to see its traffic without paying for a monitoring product. Caddy was the easy choice. I already used it for [my homelab](https://antoineboucher.info/CV/blog/posts/home-networking-evolution/), and it [obtains and renews HTTPS certificates](https://caddyserver.com/docs/automatic-https) on its own.

A reverse proxy is the front desk of a building. Every visitor comes to the same counter, says which site they want and is taken to the right door. The sites behind it never deal with the street, and the encryption that puts a padlock in the browser is handled in one place.

Here is that desk with three invented sites behind it. Ask for a site that nobody wrote a rule for, then stop the notes app and ask for it again.

A visit passes a name, a port, a certificate and a rule before any application hears about it. When the application is down, Caddy answers in its place, with an error. My health checks would later take that for good news.

It ran on a `t4g.nano`, one of the smallest machines EC2 rents: half a gigabyte of memory for $0.0042 an hour, or about ten cents a day.

![EC2 launch page with Amazon Linux 2023 on Arm and the t4g.nano instance type selected](https://antoineboucher.info/CV/blog/posts/reverse-proxy-infrastructure/images/ec2-launch.png "The whole server, as ordered in May 2024.")

Caddy wrote its access logs as JSON, one file per site. Every night a Python script sent those files to CloudWatch. A Step Functions workflow then ran two Lambda functions in sequence: the first queried the day's logs for the addresses that had visited, and the second looked up roughly where each one was. The result landed on a dashboard, next to the request counts and the error rates.

![CloudWatch dashboard with four panels: error rates and requests, instance network traffic, an empty grey panel, and storage size](https://antoineboucher.info/CV/blog/posts/reverse-proxy-infrastructure/images/cloudwatch-dashboard.png "One week of traffic in May 2024. I greyed out the panel that listed visitors' addresses.")

## A query that always answered one

One of the numbers was wrong from the start. I wanted to know who was visiting and how often, and this was my query:

```sql
fields @message
| parse @message /"remote_ip": "(?<remote_ip>[^"]+)"/
| stats count_distinct(remote_ip) as unique_ip by remote_ip
| sort unique_ip desc
```

Every row came back with a 1. The query groups the lines by address, then counts how many different addresses each group contains, and that can only ever be one. What I meant was the number of requests per address:

```sql
fields @message
| parse @message /"remote_ip":\s*"(?<remote_ip>[^"]+)"/
| stats count(*) as requests by remote_ip
| sort requests desc
```

A tiny case shows it. Visitor A made three requests, and visitor B made two.

| Visitor | First query | Second query |
| --- | --- | --- |
| A | 1 | 3 |
| B | 1 | 2 |

The counts had a second problem, one step earlier. My nightly script reread each log file from the beginning, so any line still in the current file was sent again the following night and counted twice. It needed to remember where it had stopped, or to send only the files Caddy had finished writing.

Neither mistake produced an error message. The pipeline ran, the dashboard filled up, and the charts looked reasonable. The cheapest protection I know is to test a new chart on a case where you already have the answer.

## A server I could rebuild

The AWS machine had been configured by typing commands into it. If it had died, I would have rebuilt it from my notes. The second generation fixed that. Terraform creates a small VPS and its DNS records, Ansible installs and configures everything on it, and Caddy runs in a container.

A DNS record is the line in the internet's phone book that ties a name to a server. Both tools read a written description of what should exist and make the machine match it. The files stay in version control, so I can see what changed and run them again on an empty server.

Splitting the work between two tools raises a question that is easy to skip: when both can edit the same DNS record, which one owns it? If neither knows about the other, each deployment can undo the previous one. In my setup Terraform publishes a flag saying that it manages the main records, and Ansible reads it and leaves them alone. It is a tiny piece of code, and it settles the question: every record has one owner, written down.

For the whole system explained from the beginning, with a small version to run at home, see [how my website's infrastructure works](https://antoineboucher.info/CV/blog/posts/infrastructure-as-code-guide/).

I also gave up the nightly pipeline. A command downloads the logs when I am curious, and a Python script turns them into a PDF report with status codes, response times and traffic by hour. For a personal server, that is enough.

## Checking the file after it was live

In the autumn of 2026 I read through the whole repository, step by step, in the order a deployment really runs. The code is private, so I will describe the sequence and leave out the details.

A deployment made a backup of the current configuration, wrote the new one in its place, restarted Caddy, and then validated the file. The validation itself was good: it used the same custom build of Caddy as production, plugins included, so it caught errors a standard image would have missed. It simply came last. By the time it could complain, the broken file was already the live one.

The backup had a similar flaw. The automatic restore covered only the final steps of the deployment, and a bad configuration would fail earlier than that. The copy existed, but putting it back would have been a manual job.

The right order fits in a few lines (simplified here):

```bash
# 1. Write the new configuration next to the live one
render_template > Caddyfile.new
# 2. Validate it with the image that will really run it
caddy validate --config Caddyfile.new --adapter caddyfile
# 3. Only then replace the live file and reload without a restart
mv Caddyfile.new Caddyfile && caddy reload
```

If step two fails, nothing has happened yet, and the sites stay up on the old configuration. The reload matters too. A restart cuts every open connection, while `caddy reload` swaps the configuration in place and refuses one it cannot load.

## A pipeline that was always green

The continuous integration looked complete. On every push it checked the Ansible syntax, ran the linter, and validated the Terraform files. The badge was always green.

It could not be anything else. Every step carried this line:

```yaml
continue-on-error: true
```

It is a common setting while you introduce a linter to an old project and do not want to be blocked by a hundred warnings on the first day. The mistake is forgetting to remove it. From then on the green badge means that the steps ran, and says nothing about what they found.

The health checks had the same optimism. They were written to report and never to stop a deployment, and they treated almost any HTTP response as good news. An error page from the proxy proves that the proxy is up. It does not tell you that the application behind it works. A useful check asks one page that matters for a status and a sentence I know should be there, and stops everything when the answer is wrong.

In its smallest form, with an example address, it is one command:

```bash
curl --fail --silent --max-time 10 \
  https://example.com/ \
  | grep --quiet "Latest articles" \
  || exit 1
```

`--fail` turns an error status into an empty answer, `grep` looks for the sentence, and `exit 1` is what stops the deployment.

| What the visitor gets | "Any response is good" | One page, one sentence |
| --- | --- | --- |
| The right page | Passes | Passes |
| The proxy's error page, status 502 | Passes | Stops |
| Status 200 with an empty page | Passes | Stops |
| The right page, but the sentence was reworded | Passes | Stops, wrongly |

The last row is the cost: when the text changes, the check has to change with it. I prefer that false alarm to the two silences above it.

## The order I would build it in

The two generations failed in the same way. In 2024 a dashboard showed numbers that nobody had tested, and in 2026 a pipeline showed a green light that nobody had tested either. Both times I had built the thing that reports before making sure it could report something bad.

So I would start from the failure. Break the configuration on purpose, push it, and see whether anything turns red. Validate before replacing, let the restore cover every step, and give each important site one check that is allowed to block. None of that work shows on a normal day, so it has to be tried on a day when I break things on purpose.

*Diagram: The order I want. Whichever way it goes, the sites end up on a configuration that works.*

An earlier version of the AWS part ran on [Medium](https://medium.com/@antoine.boucher012/making-caddy-aws-ec2-cloudwatch-step-functions-and-lambda-work-together-creating-a-cheap-and-990fd0d9427d).

