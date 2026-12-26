---
title: "Seven years of courses at ÉTS, and two I came back to teach"
date: 2026-12-26T12:00:00-05:00
lastmod: 2026-12-26T12:00:00-05:00
description: "What I learned in the 49 courses, three co-ops and one thesis of my years at ÉTS, term by term from 2017 to 2026, with a map by subject."
translationKey: ets-courses-timeline
topic: career
post_kind: article
tags:
  - ÉTS
  - Education
  - Software Engineering
  - Computer Graphics
images:
  - images/course-map.webp
image_alt: "A chart of coloured dots in seven rows, from 2017 to 2024. Each dot is a course, and two of them are circled in orange"
image_caption: "One dot for each course, one row for each subject. The two circled ones are the courses I later taught."
---

A degree fits on one line of a CV. Behind mine there are 49 courses, three co-ops and a thesis, all at École de technologie supérieure (ÉTS) in Montréal. Listed in order, they show how someone starts with circuits and materials, and finishes with a thesis about scratches in a simulation.

<!--more-->

Pick a subject to see where it sits in those years. Two of the dots are circled: I took the course as a student, then came back as its teaching assistant.

{{< try "courses" >}}

Maths and physics fill the first half. Security and cloud arrive only at the end. The lists below give every course in the term I completed it, with what it teaches and, where I still have the work, what came out of it. The explanations follow the course descriptions that ÉTS publishes, [like this one](https://www.etsmtl.ca/etudes/cours/gti660).

## 2017 and 2018: machines first

I came in through the *Cheminement universitaire en technologie*, a year that prepares students for an engineering degree at ÉTS. The first term was mostly physical: materials, circuits, and the controllers that run factory machines. The second one turned to software.

### Autumn 2017

- **Science and technology** (TCH 001). A general introduction to science and technology at university.
- **Graphic communication** (TCH 005). Technical drawing: showing an object clearly enough for somebody else to build it.
- **Materials** (TCH 006). The main families of materials, and how their properties decide where they are used.
- **Circuits** (TCH 012). Voltage, current and resistance, and how they behave together in a circuit.
- **Programmable controllers and sequential logic** (TCH 015). Programming the controllers that run machines, where each step waits for the one before.
- **Environmental technologies** (TCH 096). Technologies that deal with our effect on the environment.

### Winter 2018

- **Object-oriented programming** (INF 111). Classes, objects and inheritance, linked lists, collections, and handling errors without crashing.
- **Computer systems** (TCH 052). What each part inside a computer does, how to troubleshoot it, and how to install Windows, Linux and virtual machines.
- **Databases** (TCH 054). Organizing data in tables, linking the tables, and asking them questions.
- **Multidisciplinary project** (TCH 098). Carrying a project through in a team that mixes at least two disciplines.

An introduction to computing and a first calculus course were already behind me, so they do not appear here.

## 2018 to 2020: the tools underneath

The bachelor's degree is in information technology engineering, and the word engineering is taken seriously. Next to software design there is electricity, chemistry, and statics and dynamics, the study of forces on things that stay still or move.

### Autumn 2018

- **Chemistry and materials** (CHM 131). Atoms and bonds, gases, liquids and solids, and how to balance what goes into a reaction with what comes out.
- **Programming and networking for IT engineering** (GTI 100). Object-oriented programming with recursion and basic data structures, then how two computers talk through the layers of the Internet.
- **Introduction to IT engineering** (GTI 210). What technology does inside an organization: transactions, planning, architecture, support, and why some inventions overturn an industry.
- **Professional development, health and safety** (PRE 011). How co-ops work, how to apply for one, and how to spot and reduce the risks of a workplace.

### Winter 2019

- **Intercultural communication** (COM 115). Working with people from other cultures, running a meeting, and writing the documents a project needs.
- **Object-oriented design** (LOG 121). Design patterns, the known solutions to problems that keep coming back, with class diagrams and unit tests.
- **Mathematics for IT engineering** (MAT 415). Waiting lines and random arrivals, which explain a busy network, then the Fourier transform, which splits a signal into frequencies.

### Summer 2019

First co-op, at Wandrian. Payments and a new booking interface for Italian train tickets, with automated tests.

### Autumn 2019

- **Audiovisual signal processing** (GTI 311). How eyes and ears work, and how images, sound and video are sampled and compressed by dropping what we don't notice.
- **Software analysis and design** (LOG 210). Going from use cases to diagrams to tested code, in short rounds instead of one long plan.<br>What came out of it: a small learning platform in Python, with courses, assignments and quizzes.
- **Differential equations** (MAT 265). Equations that describe change, solved by hand, with Laplace transforms or step by step with Euler's method.

### Winter 2020

- **Design and evaluation of user interfaces** (GTI 350). Studying who will use a screen and why, sketching it, then testing it with people before building it.<br>What came out of it: a light-cycle game in the style of Tron, playable in the browser with keys or touch.
- **Statics and dynamics** (ING 150). Forces in balance, centres of mass, dry friction, and predicting motion with Newton's laws and with energy.
- **Probability and statistics** (MAT 350). Describing data, random variables, and deciding from a sample whether an effect is real or luck.

### Summer 2020

- **Linear algebra and geometry of space** (MAT 472). Vectors, planes and matrices, and the gradient, which points in the direction where a surface climbs fastest.
- **Professional practice and ethics** (PEP 110). What the law and the code of ethics ask of an engineer, starting with protecting the public.
- **Electricity and magnetism** (PHY 332). Electric and magnetic fields, circuits, and how a changing magnetic field makes a current.

These courses look far from a computer. Yet statics and dynamics is where friction comes from, and friction is the centre of [my thesis]({{< ref "/posts/thesis-wear-texture-space/index.md" >}}). Linear algebra is how a 3D scene becomes a picture at all.

## 2020 to 2023: work, then specialize

At ÉTS a co-op takes the place of a term of courses. Mine were three different kinds of software: train tickets, supplier inventories, and signing up for an insurance app. [The article about my path]({{< ref "/posts/software-engineering-journey/index.md" >}}) tells what I built there.

Each co-op also counts as a short program of its own. ÉTS awarded me three undergraduate microprograms in cooperative education, in March 2020, June 2021 and June 2022.

### Autumn 2020 and winter 2021

Second co-op, at Power Go. A parser that turns supplier files in four formats into one kind of product.

### Summer 2021

- **Digital imaging** (GTI 411). Colour models, contrast, filters, finding edges and repairing a damaged picture, both on the pixels and on its frequencies.
- **Project management and quality assurance** (GTI 510). Splitting a software project into ordered tasks, and building in the reviews, audits and measures that keep its quality up.
- **Data structures and algorithms** (LOG 320). Trees, graphs and hash tables, and estimating how a program slows down when its data grows.<br>What came out of it: an anagram finder in Java, tried on longer and longer word lists.
- **Physics of waves** (PHY 335). Oscillations, sound and light: how waves reflect, bend in a lens, interfere and polarize.

### Autumn 2021

- **Introduction to entrepreneurship** (ENT 202). Going from an idea to a business model: who needs it, what it is worth to them, and how it gets paid for.<br>What came out of it: an idea for a business that makes scanned plans searchable, with a small demo.
- **Project profitability analysis** (GIA 400). Why a dollar today is worth more than a dollar next year, and how to compare investments with that in mind.
- **Emerging topics in information technology** (GTI 780). Recent technologies, and how to judge whether they are worth adopting. Ours was the Internet of Things.<br>What came out of it: temperature and humidity sensors that send their readings to a web app, through the MQTT messaging protocol.
- **Environment, technology and society** (TIN 503). Weighing what a project does to people, to the economy and to the environment, and the engineer's part in it.

### Winter 2022

Third co-op, at Intact. A signup in six steps and the login services behind it, in Kotlin.

### Summer 2022

- **Mathematical programming: patterns and efficient algorithms** (GTI 320). Writing fast code for vectors and matrices, moving a 3D scene to the screen, and solving equations without losing precision.<br>What came out of it: a small matrix library in C++, then a program that lines up two clouds of 3D points.
- **Information systems in companies** (GTI 515). How a company's systems follow its processes, how to write down what a new one must do, and how to connect it to the others.
- **Web development technologies** (GTI 525). Building a full web application: the page, the program in the browser, the server and the database.<br>What came out of it: an app about cycling, with bike counters, their statistics and points of interest such as drinking fountains, in React and NestJS.

### Autumn 2022

- **IP networks** (GTI 611). Addresses and routes on the Internet, virtual networks, networks controlled by software, and calls carried over IP.<br>What came out of it: a telephone system with two Asterisk servers, and a simulated network that asks for data by its name instead of its address.
- **Final-year project in IT engineering** (GTI 795). Bringing the whole degree into one software project, from the need to the documentation and the public presentation.
- **Introduction to DevOps** (LOG 680). Joining development and operations: automating the build, the tests, the delivery and the configuration, then watching what runs.

### Winter 2023

- **Systems security** (GTI 619). Finding what is worth protecting in a system, how it could be attacked, how likely that is, and what to do about it.<br>What came out of it: [AuthLaravel]({{< ref "/projects/notes/authlaravel/index.md" >}}), a lab on logins, roles and sessions.
- **Multimedia databases** (GTI 660). Choosing a data model for text, images and sound, and searching them by their content instead of by file name.
- **Cloud infrastructure and services** (GTI 778). What sits behind a cloud service: virtual machines, data centres, networks, and measuring how well they perform.<br>What came out of it: a Python script that sets up a virtual network with three machines through OpenStack's API.

The last two terms hold most of what I do for a living: networks, DevOps, security and cloud services, all between September 2022 and April 2023.

## 2023 to 2026: back to graphics

I started the master's in the version that ends with a project. In the autumn of 2024 I moved to the version that ends with a thesis, which leaves fewer courses and much more research.

### Autumn 2023

- **Academic integrity workshop** (ATE 800). Telling my own ideas apart from other people's, and citing theirs properly.
- **Special topics: photorealistic rendering** (MTI 882). A topic that changes each time. Mine was making pictures that look like photos, by following light around a scene.<br>What came out of it: [a path tracer]({{< ref "/projects/ray-tracer/index.md" >}}) in C++, extended with a teammate for the final rendering competition.

### Summer 2024

- **Distributed systems in health care** (GTS 840). How hospital systems share records and medical images, with standards such as HL7 and DICOM, while keeping them private.
- **Internet security** (MGR 850). The weak points of the Internet, the attacks that use them, cryptography, and the protections that hold.
- **Physics of games** (MTI 855). Simulating cloth, solid objects and fluids fast enough for a game, and handling the moment when things touch.<br>What came out of it: a cloth that runs in the browser, rigid bodies with joints, then a fluid computed on the graphics card. Contact became the subject of [my thesis]({{< ref "/posts/thesis-wear-texture-space/index.md" >}}).

### Autumn 2024

- **Planning a research project in engineering** (MTR 801). Turning a topic into a research question: reading what exists with a critical eye, setting objectives and choosing a method.

### 2025 and 2026

Research and writing for the thesis, on contact that changes how a surface looks and grips. I defended it in August 2026, and the degree was awarded in October.

The school also recognized my student involvement for 2024-2025, in scientific and technological activities.

## Two threads

Read from the end, the list has two threads. One goes to images and simulation, the other to the platforms that software runs on.

{{< diagram "article-threads" "Ten of the courses, in the order I took them. The left thread leads to my thesis, the right one to my jobs." >}}

The threads meet more often than the diagram admits. A renderer has to be built, tested and shipped like any other program, and [the contact library I contributed to]({{< ref "/posts/ipc-toolkit-contact-library/index.md" >}}) checks every change with an automated pipeline.

## The two I came back to teach

I took *Multimedia databases* (GTI 660) in the winter of 2023. In the summer of 2024 I was its teaching assistant, writing exercises on SQL, MongoDB, Kafka and PostgreSQL. I took the course on mathematical programming (GTI 320) in the summer of 2022, and led its labs in the winter of 2026.

| Course | I took it | I taught it | Between the two |
|---|---|---|---|
| Multimedia databases (GTI 660) | Winter 2023 | Summer 2024 | A year and a half |
| Mathematical programming (GTI 320) | Summer 2022 | Winter 2026 | Three and a half years |

The same exercise is a different object from the other side of the desk. A student needs one path to the answer. Whoever helps in the lab needs to recognize the five wrong ones, and to know which question will get somebody moving again.

DevOps followed a similar road at another school. I took the introduction (LOG 680) in the autumn of 2022, and two years later I was a teaching assistant in the DevSecOps course at Polytechnique Montréal (LOG 8100).
