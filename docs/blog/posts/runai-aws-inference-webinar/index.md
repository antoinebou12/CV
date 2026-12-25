# Field notes from three tech events in 2023

> What a Run:ai webinar, a Snowflake breakfast and a GitHub Copilot evening changed in how I think about GPUs, data and AI pair programming.

- HTML page: https://antoineboucher.info/CV/blog/posts/runai-aws-inference-webinar/
- Language: en
- Translation (fr): https://antoineboucher.info/CV/blog/fr/posts/runai-aws-inference-webinar/index.md
- Published: 2023-09-28
- Updated: 2026-12-24
- Tags: Conference, Run:ai, Snowflake, GitHub Copilot, Kubernetes
- Author: Antoine Boucher (https://antoineboucher.info/CV/index-en.html)



In 2023 I sat through a webinar about GPUs, a breakfast about data warehouses and an evening about Copilot. They had little in common on paper. Each one took something I thought of as a tool problem and showed me the question of sharing or responsibility behind it.

## Run:ai: one GPU is too much for one model

The webinar came from Run:ai and dealt with serving models on AWS, on a demo cluster set up that March. I was working on course and side projects that touched GPUs and containers, and to me production inference still meant a model on a machine someone had logged into.

*Inference* is the everyday use of a model: a request comes in, the trained model answers. It often arrives in small bursts, so the card spends a good part of its day waiting.

The presenters started from waste. A company ends up with many models, each deployed on its own card, and most of the compute and memory sits idle. Their answer was to cut the GPU into fractions and let Kubernetes schedule containers onto the slices.

![Run:ai slide showing four containers, each assigned to one slice of a single GPU](https://antoineboucher.info/CV/blog/posts/runai-aws-inference-webinar/images/runai-fractional-gpus.jpeg "Fractional GPUs: several containers share one card, each with its own slice.")

The demo made it concrete. On an EKS cluster, each inference server asked for 0.4 of a GPU. With one of them running, the dashboard showed one node and 0.4 GPU allocated. Later it showed 1.2 GPUs allocated, three such slices, on two nodes: a third slice no longer fits on one card, so the cluster had grown.

*Diagram: Two slices of 0.4 leave 0.2 free on the first card. The next server needs 0.4, so it gets a second machine.*

![Run:ai dashboard showing two GPU nodes, 1.2 GPUs allocated, two running inference workloads and 46.5 percent GPU compute utilization](https://antoineboucher.info/CV/blog/posts/runai-aws-inference-webinar/images/runai-dashboard-two-gpus.jpeg "Two GPUs in the cluster, 1.2 allocated, 46.5% of the compute in use.")

This one screen holds three different numbers. There are 2 cards in the cluster. Of those, 1.2 are reserved, or 60%. And the compute gauge reads 46.5%. The first number is what you pay for, the second is what has been promised to somebody, and the third is what is working at that moment.

The slice size decides how much of the bill is lost in the gaps. With slices of 0.4, two fit on a card:

| Servers running | Cards needed | Reserved | Share of the cards reserved |
| --- | --- | --- | --- |
| 1 | 1 | 0.4 | 40% |
| 2 | 1 | 0.8 | 80% |
| 3 | 2 | 1.2 | 60% |
| 4 | 2 | 1.6 | 80% |

It never goes above 80%, because the last 0.2 of each card is too small for anybody. With slices of 0.5, two servers would fill a card completely.

Two details help here. In Run:ai, 0.4 of a GPU [means 40% of its memory](https://run-ai-docs.nvidia.com/saas/platform-management/runai-scheduler/resource-optimization/fractions), and by default the containers take turns on the computing part. Kubernetes alone [only hands out whole cards](https://kubernetes.io/docs/concepts/extend-kubernetes/compute-storage-net/device-plugins/), which is where the waste begins.

Real servers do not all ask for the same slice, and then a second kind of gap appears. Start with a whole card each, move to fractions, then spread them over the two cards.

Free space in two pieces is worth less than the same space in one. By default, Run:ai [fills the machines it already uses](https://run-ai-docs.nvidia.com/saas/platform-management/aiinitiatives/resources/node-pools) before it turns to an empty one.

I never deployed Run:ai, but I kept that gap between what is allocated and what is used. If I cannot say who holds a GPU and how busy it is, I have a shared server and no platform. I would also agree on a latency target before choosing what triggers scaling.

Latency is the time between a request and its answer. The order matters, because a card can be busy and still answer fast, or look calm while people wait. If the target is an answer within a set time, that waiting is the signal to add a machine.

## Snowflake: sharing without copying

On March 29, Snowflake held its Data for Breakfast at the Four Seasons in Montréal. I knew enough SQL to be dangerous and came for production stories. The opening talk put governance, security and privacy up front, and the customers then showed why.

Sharethrough showed its real architecture: events arriving through AWS, Airflow and Fivetran feeding Snowflake, and tables going out to Looker and to exports on three clouds.

![Slide of Sharethrough's data architecture, from AWS and Airflow through Snowflake to exports, Looker and SignalFx](https://antoineboucher.info/CV/blog/posts/runai-aws-inference-webinar/images/snowflake-sharethrough.jpeg "Sharethrough's architecture slide, with the warehouse in the middle.")

Infostrux, a consulting partner, followed with problems it sees at its customers: data copied from place to place by scripts, logic scattered over several systems, and pipelines limited by the weakest one. Some of the stories stayed with me. A healthcare customer shared data with partners across three continents. A tax-sector team loaded very large datasets before knowing which questions it would ask. In clean rooms, two companies compare overlapping data while neither hands over its raw tables.

A clean room is easier to picture as a conversation. Say two companies want to know how many customers they have in common:

**Counting shared customers in a clean room**

```text
actors: Company A | Clean room | Company B
Company A -> Clean room: Connects its customer table
Company B -> Clean room: Connects its customer table
Company A -> Clean room: How many customers do we share?
Clean room -> Clean room: Checks that this question is allowed
Clean room --> Company A: One total, without any names
```

I had thought of sharing data as sending a file. That morning it became granting access to one governed copy, with rules on who sees which rows. A warehouse earns its cost when several teams or partners need the same data, and it still needs someone watching the compute left running.

| | Sending a file | Granting access |
| --- | --- | --- |
| Number of copies | One more each time | Still one |
| When a row is corrected | The old file stays wrong | Everybody sees the correction |
| When a partner leaves | The file is still on their disk | The access is removed |

## Copilot: a draft that someone has to own

The last one was closer to home. On September 28, Cédille, a student club at ÉTS, invited GitHub and Arctiq to show what was new in Copilot. About a dozen of us sat in a classroom, with part of the presentation coming in by video.

![Classroom at ÉTS during the Copilot session, students with laptops facing a projected code editor and a video call](https://antoineboucher.info/CV/blog/posts/runai-aws-inference-webinar/images/copilot-cedille-room.jpeg "September 28, 2023, room A-1302 at ÉTS.")

Copilot Chat was the main subject: explaining and refactoring code inside the editor, beyond completing the current line. The demo that got a reaction was `/createNotebook`, which drafts a Jupyter notebook from code already in the repository. The questions were practical. People wanted to know what leaves their machine, who answers for the licence of generated code, and whether they could use it on assignments or during an internship.

Thanks to Thierry Madkaud and Eldrick Wega for presenting. I left thinking of Copilot as a fast first draft. It is good at explaining unfamiliar code and at setting up tests, and whoever commits the result has to understand every line. That spring I had already started [getting ChatGPT to draw diagrams](https://antoineboucher.info/CV/blog/posts/uml-mcp/), where the same rule applies to every arrow.

