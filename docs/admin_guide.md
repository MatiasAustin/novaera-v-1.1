# NOVAERA - Admin CRM & Dashboard User Guide

Welcome to the administrative control hub of **NOVAERA**. This platform is designed to govern client acquisition, manage incoming growth audits, track ongoing design/development projects, log finances, and structure internal communications.

This guide provides operational guidelines for team members across all roles.

---

## 1. Access & Security System

### Authentication Modes
The platform operates on a dual-path authentication protocol:
1. **Production Clerk Auth:** If configured, the platform secures dashboard access using Clerk authentication. Only members assigned authorized organizational domains are granted backend entry.
2. **Local Simulation Hub:** During local staging or development, if Clerk keys are not detected, a simulated authentication environment activates automatically.

### Simulated Role Switcher
In simulation mode, you can toggle roles instantly from the sidebar interface. The active user profile is synchronized dynamically using browser `localStorage` under `novaera_sim_user`.
- **Active User Info Block:** Located in the bottom-left sidebar.
- **Dynamic Role Swapping:** Click on the profile details to trigger the selector dropdown and change your simulated user profile.

---

## 2. Role-Based Permissions & Responsibilities

The admin panel dynamically hides, locks, or adjusts access depending on your role. Below is the privilege matrix:

| Section / Page | Admin | Sales | Operations | Finance |
| :--- | :--- | :--- | :--- | :--- |
| **Overview Dashboard** | Full Access | Full Access | Full Access | Full Access |
| **Leads & Kanban Pipeline** | Read / Write | Read / Write | Read Only | View Only |
| **Client Profiles & Invoices**| Read / Write | Read / Write | Read / Write | Read / Write |
| **Projects & Deliverables** | Read / Write | View Only | Read / Write | View Only |
| **Audits Console** | Read / Write | Read / Write | Read Only | No Access |
| **Finance Ledgers** | Read / Write | View Only | No Access | Read / Write |
| **Content CMS Manager** | Read / Write | View Only | Read / Write | No Access |
| **Global Settings & Keys** | Read / Write | No Access | No Access | View Only |

---

## 3. Leads Management & Kanban Pipelines

The **Leads Pipeline** is the engine of NOVAERA's growth funnel. 

### Kanban vs. Table View
Toggle between views using the buttons at the top right of the Leads interface:
- **Kanban Board:** A visual grid displaying lead cards organized into columns representing stages. Drag and drop cards from left to right as the lead advances.
- **Table view:** A spreadsheet-style grid useful for fast searching, filtering by source/budget, and batch exports.

### Pipeline Stages
Leads progress through the following seven sequential stages:
1. **New Lead:** Newly submitted forms from the website.
2. **Contacted:** Initial outreach email or call logged.
3. **Discovery Call:** Strategy alignment meeting scheduled or completed.
4. **Proposal Sent:** Growth infrastructure scope and pricing proposal dispatched.
5. **Negotiation:** Scope revisions and contract review.
6. **Won:** Client signed contract. *(Triggers automatic creation of a Client Profile)*.
7. **Lost:** Archived deal.

### Managing a Lead
Click on any lead card or table row to open the **Lead Details Panel**:
- **Status Update:** Select the dropdown to manually shift stages.
- **Deal Assignment:** Assign ownership of the lead to specific team members.
- **Log Notes:** Add interaction logs (e.g. *"Spoke with CEO, looking to scale past $50k MRR"*). Notes are appended with creator timestamps.
- **Metadata View:** Inspect UTM campaigns, IP addresses, budget sizes, and referral channels.

### Import & Export Operations
- **Exporting CSV:** Click **Export CSV** in the Leads view to download all columns of leads currently stored in the system.
- **Importing CSV:** Click **Import CSV** to select a CSV file. The file must match header labels (`Name`, `Email`, `Company`, `Budget`, etc.). Simulated entries are parsed client-side and saved into the database instantly.

---

## 4. Client Profiles & Project Deliverables

When a lead transitions to **Won**, they are added to the **Clients Hub**.

### Client Profiles
Each client profile houses:
- **Retainer Details:** Monthly recurring contract value (MRR) and renewal schedule.
- **Communication Logs:** History of calls, formal check-ins, and shared files.
- **Invoices Listing:** Financial tracking of paid vs. overdue accounts.

### Project Tracking
For every active client retainer, a project outline tracks deliverables:
- **Kanban Task Lists:** Categorized into `Todo`, `In Progress`, and `Completed`.
- **Milestone Deadlines:** Target launch dates for websites, ad creatives, or CRM automation setups.
- **Team Assignment:** Assign developer, designer, or copywriter roles to specific items.

---

## 5. Audit Requests Console

The **Audits page** monitors requests submitted via the free Interactive Audit page.

- **Checklist Generation:** Each incoming request compiles client data (e.g., brand channels, acquisition funnels, backend digital assets).
- **Interactive Scoring:** Review the website, advertising presence, and infrastructure of the applicant. Use the sliders to evaluate their status (0-100 score).
- **Recommendation Engine:** Draft specific recommendations (e.g., *"Set up Meta Pixel, optimize landing page mobile speed"*).
- **Save State:** Submitting evaluations updates the record status from `Pending Review` to `Completed`.

---

## 6. Financial Ledger

The **Finance Dashboard** serves as the company's balance sheet.

- **MRR Trackers:** Shows active monthly recurring revenue.
- **Invoices Log:** Access status controls (`Paid`, `Overdue`, `Draft`).
- **Expense Logging:** Track software subscriptions, contractor fees, and advertising spending to keep profitability metrics calculated automatically.

---

## 7. Global Settings & Integrations

The Settings panel provides quick toggle checkmarks to monitor system setups:
- **API integrations:** Verify connections to Supabase, Clerk, and Resend.
- **Branding Assets:** Setup brand palettes, logo assets, and legal parameters.
- **Team Roles Management:** Review user directories and access keys.

> [!WARNING]
> If Clerk is activated, local role switching is bypassed. Make sure all team members are invited to your Clerk Dashboard project before restricting simulation modes!
