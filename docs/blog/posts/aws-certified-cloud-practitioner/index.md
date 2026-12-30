# How I studied for AWS Cloud Practitioner, then for Claude

> About 60 hours for AWS Cloud Practitioner in 2024, three Claude Academy courses in 2026, and the study habits I kept between the two.

- HTML page: https://antoineboucher.info/CV/blog/posts/aws-certified-cloud-practitioner/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/posts/aws-certified-cloud-practitioner/index.md
- Published: 2024-05-14
- Updated: 2026-12-29
- Tags: AWS, Certification, Cloud, Learning, Claude
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)



I passed the AWS Certified Cloud Practitioner exam on April 29, 2024, after about 60 hours of study. Two years later I went back to structured courses, this time on the Claude API and the Model Context Protocol. The subjects are far apart, but in both cases the material stuck best when I had something to do with it.

## Video first, then anything but video

The exam, CLF-C02, covers a wide range of services without going deep into any of them. That makes it a vocabulary test, and vocabulary from lectures fades quickly. So I split roughly two weeks of focused work in two, with a different format in each half.

The [official guide](https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02.html) gives the weight of each part, which is a good way to share out your evenings:

| Part of the exam | Weight | In plain words |
| --- | --- | --- |
| Cloud technology and services | 34% | Which service does what |
| Security and compliance | 30% | What AWS protects, and what stays your job |
| Cloud concepts | 24% | Why rent computers instead of buying them |
| Billing, pricing and support | 12% | How the bill is made, and who to call |

There are 65 questions, and 15 of them don't count: AWS is trying them out for later exams and doesn't say which. You need 700 on a scale from 100 to 1,000. A wrong answer costs nothing more than a blank, so answer them all.

The security part rests on one idea, the shared responsibility model. AWS looks after some layers, you look after the rest, and the line moves with the service. Three cases are enough to see it:

| Task | Virtual server (EC2) | Managed database (RDS) | File storage (S3) |
| --- | --- | --- | --- |
| Guard the building and the machines | AWS | AWS | AWS |
| Update the operating system | You | AWS | AWS |
| Decide who can read your data | You | You | You |

When a question asks "who is responsible", find the row first, then the service. The last row never changes.

The first half of my two weeks was the Ultimate AWS Certified Cloud Practitioner course on Udemy, videos and hands-on labs together. It gave me the names and the map: which service stores, which one computes, which one sends the bill.

The second half was practice on [AWS Skill Builder](https://skillbuilder.aws/). [Cloud Quest](https://aws.amazon.com/training/digital/immersive-learning/) turns the Cloud Practitioner material into a role-playing game, where each quest is a small problem solved with real services. It is free for that role, and it was much easier to finish a quest on a tired evening than another chapter of video.

![AWS Cloud Quest page describing a role-playing game set in a 3D city](https://antoineboucher.info/CV/blog/posts/aws-certified-cloud-practitioner/images/aws-cloud-quest.png "Cloud Quest: the same services as the course, met through small tasks.")

The Escape Room puts exam-style questions against a clock, and I used it with the official prep course during the free trial of the paid tier. I added the free [W3Schools practice exam](https://www.w3schools.com/aws/aws_cloudessentials_awscert.php). A surprise in the format of the questions costs more than a gap in the content, so I would not skip this step.

If you do the labs in your own account, set a budget alert first. Then learn what it does, because the word "alert" is meant literally. Here is a two-hour lab on a rented server, with invented prices. Leave the server on, stop it or delete it, and choose the day you look at your account again.

The middle choice is the surprise. A stopped server is no longer charged for, but [its disk still is](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/how-ec2-instance-stop-start-works.html). As for the alert, AWS refreshes its budgets [up to three times a day](https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html), so the email can come hours after the limit is passed. It tells you to act. Unless you set up an action beside it, nothing is switched off for you.

## The closet at home, redrawn in the cloud {#map}

The names stuck once I compared them with [the server in my closet](https://antoineboucher.info/CV/blog/posts/home-networking-evolution/#map). Nearly every part has a cousin:

| In my closet | On AWS | What it does |
| --- | --- | --- |
| The closet itself | An Availability Zone | One place, with its own power and network |
| The router's link to the Internet | Internet gateway | The door between the private network and the world |
| The home network | VPC, cut into subnets | A private set of addresses |
| The firewall rules | Security groups | Who may talk to what |
| Caddy, at the front | Elastic Load Balancing | Receives visits and hands them out |
| A virtual machine on Proxmox | EC2 | A computer that exists only in software |
| A container | ECS or Fargate | One program with what it needs |
| The shared folder on disk | S3 for files, EBS for a machine's disk | Keeps the data when the program is replaced |
| The VPN | Client VPN | Lets me in from outside |
| My name taped on the server | IAM | Who is allowed to do what |

The difference is the closet. At home there is one. On AWS a **region** has several zones, far enough apart to fail separately, and you choose how many you pay for. Break something below, first with two zones, then with one.

With one zone, AWS is a very tidy closet: comfortable, and just as easy to lose in one go. The second zone is what the closet could never offer. It is not automatic, and it is not free, since the copy of the database costs about as much as the database. Two details from the documentation explain what you see: switching to the copy [typically takes 60 to 120 seconds](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZ.Failover.html), and S3 already [keeps files in at least three zones](https://docs.aws.amazon.com/AmazonS3/latest/userguide/DataDurability.html) unless you choose a one-zone class.

## Thirty extra minutes for a second language

English is my second language, and the scenario questions are long. AWS grants 30 extra minutes to non-native speakers through an accommodation called ESL +30. It has to be requested in the AWS Certification account *before* booking the exam, under "Exam accommodations". Mine was approved with no expiry date.

The exam lasts 90 minutes, so about 83 seconds per question. With the extra half hour it becomes 111 seconds. That is enough time to read a long scenario twice.

![AWS Certification account showing the ESL +30 accommodation as approved, with no expiration](https://antoineboucher.info/CV/blog/posts/aws-certified-cloud-practitioner/images/esl-30-approved.png "The accommodation to request before you schedule.")

The exam is given by Pearson VUE, in a test centre or online with a proctor. For the online version, install and test their software before the day, clear the room and the second monitor, and log in at least half an hour early, because check-in can drag. The [badge](https://www.credly.com/badges/b57717b2-640e-459b-be04-6de7062b1564) arrives from Credly a few days later.

## Back to class for the Claude API

In October 2026 I completed three Claude Academy courses from Anthropic: Claude Platform 101, Introduction to Model Context Protocol, and Building with the Claude API.

This time I came with a project already running. [uml-mcp](https://antoineboucher.info/CV/blog/posts/uml-mcp/), my server that draws diagrams for AI assistants, is built on the Model Context Protocol. The API course covers how a request is shaped, how a model calls tools and how answers are streamed, which is the client's side of the conversation my server has been having since 2025.

The protocol, MCP for short, is an agreed way for an AI application to use outside tools. The model itself cannot open a file or draw a picture. It can only write that it wants a tool to be used, and the application around it does the work:

**One question that needs a tool**

```text
actors: Application | Claude | uml-mcp
Application -> Claude: The question, and the list of tools
Claude --> Application: Please run the drawing tool with this text
Application -> uml-mcp: Runs the tool
uml-mcp --> Application: The diagram
Application -> Claude: Here is the result
Claude --> Application: The answer, a few words at a time
```

I had already written the uml-mcp part. The course was about the other two.

The order was reversed from AWS. There, the words came first. With Claude I had the code first and the course second.

## What I kept

Mixing formats helped more than adding hours. A course gives structure, a lab or a game shows what I did not understand, and practice questions show how I will be asked. The last habit is to book the exam while the material is fresh.

I also keep the certificate in proportion. Cloud Practitioner says I can follow a conversation about AWS and find the right service. Someone who already runs production systems there would do better with a role-specific exam. For a newcomer to cloud vocabulary, it is a good first checkpoint.

An earlier version of the AWS part ran on [Medium](https://medium.com/@antoine.boucher012/a-journey-to-aws-certified-cloud-practitioner-9b17dffe4533).

