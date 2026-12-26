# From Flash games to cloud platforms and graphics research

> How I went from Flash games and a school makerspace to cloud platforms, teaching DevSecOps and a master's thesis in computer graphics.

- HTML page: https://antoineboucher.info/CV/blog/posts/software-engineering-journey/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/posts/software-engineering-journey/index.md
- Published: 2023-12-30
- Updated: 2026-12-25
- Tags: Software Engineering, Career, Teaching, DevSecOps, Computer Graphics
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)



The first programs I cared about were small Flash games, written in high school around 2010. In August 2026 I defended a master's thesis on surface wear in real-time graphics and, the same month, started an internship at La Caisse, where I help move applications to AWS containers, two years after [a first AWS certification](https://antoineboucher.info/CV/blog/posts/aws-certified-cloud-practitioner/). This is the road between the two, including the stops that looked like detours: a makerspace, a hovercraft, an imaging lab and a trading club.

The stops overlap, so here they are in order before the stories.

| When | Where | What I did there |
| --- | --- | --- |
| Around 2010 | High school | Flash games |
| 2017 and 2018 | A makerspace, then Algolux | 3D printers, then automated camera tests |
| 2017 to 2023 | ÉTS and co-op jobs | A hovercraft, a bachelor's degree, systems to connect |
| 2023 to 2025 | AlgoÉTS | President of the trading club |
| From August 2023 | ÉTS | Master's degree in graphics, defended in August 2026 |
| From February 2024 | ÉTS, then Polytechnique Montréal | Teaching assistant |
| March 2025 to January 2026 | IMC2 | Pipelines and cloud infrastructure |
| August 2026 to January 2027 | La Caisse | Moving applications to AWS containers |

The last four years are the crowded part. Twice, four of them ran at the same time:

![Timeline from January 2023 to January 2027 with seven bars: AlgoÉTS, IONODES, the master's degree, teaching at ÉTS, teaching at Polytechnique, IMC2 and La Caisse](https://antoineboucher.info/CV/blog/posts/software-engineering-journey/images/overlap.svg "The shaded periods are the ones with four commitments at once: from September 2024 to January 2025, and from March 2025 to January 2026.")

## Games first, then a makerspace

Flash was a generous place to start. A loop ran, a score went up, and a friend could click on the result. I picked up HTML and JavaScript along the way, then moved to heavier engines around 2015 and rebuilt old favourites in Unity, CryEngine and Unreal, where a single asset could take a week to look right.

I never quite left that period behind. My [FlashGames page](https://antoinebou12.github.io/FlashGames/) plays Flash in the browser again, and [retroarch-web-games](https://antoineboucher.info/CV/blog/projects/notes/retroarch-web-games/), a Docker image that serves classic consoles from a web page, had 15,588 Docker Hub pulls as of December 2026.

Around 2017 I managed the makerspace at Collégial International Sainte-Anne. The job was 3D printers, VR headsets and students stuck on their wiring late on a Friday. I also built a remote-controlled car that ran over Wi-Fi. When it only steered left, the cause could be the firmware or a loose piece of the mechanism, and I had to check both. That was the year I got serious about web development, and the year I started making [Snapchat lenses](https://antoineboucher.info/CV/blog/posts/snapchat-lens-creator/).

## Two summers in an imaging lab

Algolux, a Montréal company working on computational photography, took me on as an engineering intern for two summers, from May to August 2017 and again in 2018. A camera does a lot of work between the sensor and the picture you see, and somebody has to check that work. I automated part of the checking: Ansible scripts to set up the machines, small Flask services to trigger a capture or display a test image remotely, and Python tools to look at raw colour values.

I also helped build an outdoor image dataset of about 12,000 pictures. A game is right when it feels right. Here the software had to agree with a measurement, which is a habit I kept.

![Research poster in French about improving image quality with artificial intelligence, with the Algolux and Collégial International Sainte-Anne logos](https://antoineboucher.info/CV/blog/posts/software-engineering-journey/images/algolux-research-poster.png "The poster I made at Collégial International Sainte-Anne about the work at Algolux.")

## A hovercraft before the microservices

I came to École de technologie supérieure (ÉTS) through its technological path in 2017–2018, and what I remember from it is a hovercraft. It had a wooden deck, a blue plastic skirt, a yellow lift fan, foam around the propeller and a great deal of red tape. It was a lesson in integration: lift, thrust and electronics all had to work in the same small space at the same time.

![Small hovercraft prototype on a gym floor, with a blue skirt, a yellow lift fan and a ring of blue foam around the rear propeller](https://antoineboucher.info/CV/blog/posts/software-engineering-journey/images/ets-hydroglisseur-prototype.png "The ÉTS hovercraft: lift fan in the middle, electronics in the box, tape everywhere else.")

I have met the same problem in software ever since. During the bachelor's degree (2018 to 2023, with [every course listed here](https://antoineboucher.info/CV/blog/posts/ets-courses-timeline/)), my co-ops were mostly about joining systems that had not been designed for each other.

At Wandrian it was payments and a new booking interface for Italian train tickets, plus the Selenium tests that caught regressions in it. At Power Go it was a parser for supplier feeds arriving as XML, JSON, CSV or Excel. At Intact, in 2022, it was a six-step signup flow and login services in Kotlin, on microservices with more than 10,000 active users.

The supplier feeds are a good example of what joining means. One supplier sends a price in an Excel column, another in an XML tag, a third in a JSON field. The parser reads each format in its own way and hands the rest of the program one kind of product. After that, nobody downstream needs to know where it came from.

With an invented bicycle pump, the same fact can arrive in three shapes and leave in one:

```text
Supplier A, CSV    PUMP-7;Floor pump;24,95
Supplier B, XML    <item sku="PUMP-7"><price>24.95</price></item>
Supplier C, JSON   {"code": "PUMP-7", "priceCents": 2495}

After the parser   code PUMP-7, price 24.95
```

A comma for the decimals, a different name for the code, a price in cents: each one is trivial, and each one is a wrong price if nobody notices.

Here are the three lines with a program that reads them too quickly. Tick the box to teach it each supplier's habits, or change the lines.

A price that looks valid is the dangerous kind, because no error points to it. The rule about each supplier belongs in one place, at the door, and it needs a test.

In the summer of 2023 I joined IONODES as a cloud developer on a video and IoT platform. I designed its three-tier subscription model with Auth0 and connected its C# logs to Sentry, a combination I still work on as an [open-source .NET package](https://antoineboucher.info/CV/blog/posts/serilog-sentrysdk-structured-errors/).

Meanwhile I was running a student club. I was president of AlgoÉTS, the algorithmic trading club, from January 2023 to January 2025. We gave Python workshops, ran our own infrastructure and held a [paper-trading competition](https://antoineboucher.info/CV/blog/posts/algoets-markets-first-competition/) that brought in more than 170 participants and 4,154 orders.

![Classroom screen showing the AlgoÉTS logo and the title Python 101, Science des données](https://antoineboucher.info/CV/blog/posts/software-engineering-journey/images/algoets-python-101.png "Setting up for Python 101, one of the club's workshops.")

## Twenty teams on one GitLab

I started teaching in February 2024, as a teaching assistant at ÉTS on mobile development, integrator projects and databases. That September I took a second position at Polytechnique Montréal, in the DevSecOps course (LOG 8100).

The Polytechnique job was partly classroom, partly operations. About twenty teams worked at the same time in a GitLab workspace that I built and maintained: the repositories, the CI/CD templates and the runners that execute them. A mistake in a template lands in twenty projects at once. The runners have to hold during deadline week, and a lab that only works on my laptop is not a lab. In class I helped students debug Docker and Kubernetes, and we worked through security scenarios based on the OWASP guidance on common risks.

CI/CD means that a machine builds, checks and delivers the code each time somebody changes it. The list of steps is written in a file, and a runner is the program that carries them out. Most of those steps are the same for every team, so they live in one template that each project borrows.

*Diagram: One file feeds every project. A fix reaches all of them at once, and so does a mistake.*

![Students and a guest speaker in front of a screen reading Les assistants AI et la sécurité, during a session with Arctiq at Polytechnique Montréal](https://antoineboucher.info/CV/blog/posts/software-engineering-journey/images/arctiq-guest-session.png "A guest session with Arctiq on AI assistants and security, in the DevSecOps course.")

From March 2025 to January 2026 I did the same kind of work for IMC2, a cybersecurity research institute. I split a monolith into one repository per service, ran five GitLab pipelines across two Kubernetes clusters on Google Cloud, and described the network and the monitoring in Terraform so that a release could be repeated. For most of that year I was explaining pipelines to students while depending on my own.

A monolith is one large program where everything ships together. Cut into services, each part can be changed and released without waiting for the others. The price is that there is now a network between them, and somebody has to write down how it is set up. Terraform is that written description: you state which machines and rules you want, and it creates what is missing.

## Back to graphics, with a thesis

The master's degree at ÉTS, which I began in August 2023, brought me back to what the games were about: something on screen that reacts. My thesis is about real-time surface wear in interactive physics simulations. When two objects rub in a simulation, the solver works out how hard and in which direction, then usually throws that away. I keep it and use it to change the texture and the friction where the contact happened. The [thesis article](https://antoineboucher.info/CV/blog/posts/thesis-wear-texture-space/) shows the result.

Part of the work went back into shared code. My pull request adding friction that depends on direction was merged into the [IPC Toolkit](https://antoineboucher.info/CV/blog/posts/ipc-toolkit-contact-library/), a C++ library for contact simulation, in April 2026.

## At La Caisse

From August 2026 to January 2027 I am a software developer intern at La Caisse, in Digital and Analytics Solutions. I have been modernizing how applications are deployed on AWS, with the infrastructure written in AWS CDK and the services packaged as containers. I also built an AI-assisted documentation system that maps the company's technologies and data, and I work on process automation in TypeScript and C#. The offices carry a lot of Québec art, which gives the place a character of its own.

What I want next is work that keeps both halves together: platforms that other people can build on, and graphics code where you can see at once whether you got it right.

