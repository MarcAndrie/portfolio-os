# Portfolio OS - Master Plan

## Goal

Build a memorable developer portfolio that feels like a personal operating system instead of a generic portfolio template.

Style:

* Dark mode only
* Technical / developer focused
* Grid background
* Card-based navigation
* Smooth transitions
* Premium but minimal

Tech Stack:

* Next.js 15
* TypeScript
* Tailwind CSS
* Framer Motion
* Lucide React
* Vercel Deployment

No database.
No authentication.
No admin panel.
No CMS.

---

# Folder Structure

src/
│
├── app/
│   ├── page.tsx
│   ├── layout.tsx
│   └── globals.css
│
├── components/
│   ├── FlashCard.tsx
│   ├── CardNavigator.tsx
│   └── cards/
│       ├── ProfileCard.tsx
│       ├── TechStackCard.tsx
│       ├── ProjectsCard.tsx
│       ├── CertificationsCard.tsx
│       ├── ResumeCard.tsx
│       ├── GithubCard.tsx
│       └── ContactCard.tsx
│
├── data/
│   └── portfolio.ts
│
└── types/
└── portfolio.ts

---

# Card Flow

01 → Profile
02 → Tech Stack
03 → Projects
04 → Certifications
05 → Resume
06 → GitHub
07 → Contact

Only one card visible at a time.

---

# Card 01 - Profile

Header:

01 / PROFILE

Title:

MARC
ANDRIE.

Content:

Computer Science graduate focused on
building modern web applications using
ASP.NET Core MVC, SQL Server, and TypeScript.

Status Panel:

Location
Dasmariñas, Cavite

Focus
Software Engineering

Learning
SAP

Status
Open To Work

---

# Card 02 - Tech Stack

Header:

02 / TECH STACK

Title:

TECH
STACK.

Sections:

Frontend

* HTML
* CSS
* JavaScript
* TypeScript
* React

Backend

* C#
* ASP.NET Core MVC
* REST APIs

Database

* SQL Server
* MySQL

Tools

* Git
* GitHub
* VS Code
* Postman

---

# Card 03 - Projects

Most Important Card

Title:

PROJECT
SHOWCASE.

Projects:

Leave Management System

* ASP.NET Core MVC
* SQL Server
* Approval Workflow
* Employee Leave Tracking

Room Scheduling System

* Thesis Project
* Scheduling Engine
* Conflict Detection
* Faculty & Room Management

Portfolio OS

* Next.js
* TypeScript
* Tailwind
* Framer Motion

Future:

Job Application Tracker

Status:
Planned

---

# Card 04 - Certifications

Title:

CERTIFICATIONS.

Initial Content:

Microsoft Learn
In Progress

freeCodeCamp
Planned

Cisco
Planned

Expandable later.

---

# Card 05 - Resume

Title:

RESUME.

Display:

resume.pdf

Updated:
June 2026

Buttons:

Download Resume

---

# Card 06 - GitHub

Title:

GITHUB
ACTIVITY.

Display:

Repositories
Top Languages
Latest Projects

Future:

Real GitHub API integration.

Version 1:

Static data.

---

# Card 07 - Contact

Title:

CONTACT.

Display:

Email

GitHub

LinkedIn

Location

Call To Action:

Let's Build Something.

---

# Navigation System

Version 1

Bottom controls:

← Previous
Next →

Keyboard:

Left Arrow
Right Arrow

Only after all cards are complete:

Version 2

Stacked Flash Cards
Smooth Slide Animations
Card Depth
Mouse Drag Support

---

# Color System

Background

#080A12

Accent

#40513B

Text

#FFFFFF

Muted

#A1A1AA

Borders

rgba(255,255,255,0.10)

---

# Development Order

Phase 1
✔ Profile

Phase 2
✔ Tech Stack

Phase 3
✔ Projects

Phase 4
✔ Certifications

Phase 5
✔ Resume

Phase 6
✔ GitHub

Phase 7
✔ Contact

Phase 8
Navigation

Phase 9
Animations

Phase 10
Deployment

---

# Deployment

GitHub Repository

Portfolio OS

Deploy:

Vercel

Custom Domain (optional)

marcandrie.dev
