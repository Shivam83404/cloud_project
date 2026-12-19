# CloudWise – Smart Cloud Cost & Service Model Advisor

CloudWise is a cloud decision-support platform that helps users choose a suitable cloud service model and estimate infrastructure costs based on workload requirements.

It compares IaaS, PaaS, SaaS, and On-Premise solutions through cost analysis, service recommendations, auto-scaling simulation, and scenario management.

## Student & Hackathon Details

| Detail | Information |
|---|---|
| Student Roll Number | 2500320101077 |
| Personal Variant | 77 |
| Problem Number | 2 |
| Problem Statement | CloudWise – Service Model and Cost Advisor |
| Hackathon | ABES Cloud Hackathon 2026 |

## Key Features

- **Workload Analysis:** Enter users, storage, data transfer, traffic patterns, OS control, and campus data requirements.
- **Smart Recommendations:** Recommends a suitable service model and deployment model based on workload requirements.
- **Cost Calculator:** Compares On-Demand IaaS, Reserved IaaS, PaaS, SaaS, and On-Premise.
- **Cost Breakdown:** Separates compute, storage, and data-transfer costs.
- **Break-Even Analysis:** Compares cumulative infrastructure costs over 36 months.
- **Auto-Scaling Simulator:** Simulates hourly instance requirements, fixed provisioning, over-provisioning, and SLA breach hours.
- **Scenario Management:** Saves workload scenarios using Supabase.
- **Scenario Comparison:** Compares two saved scenarios.
- **Shareable Scenarios:** Provides individual scenario pages using unique IDs.
- **PDF Export:** Exports cost analysis as a PDF.

## Technology Stack

| Technology | Purpose |
|---|---|
| Next.js | Frontend and API routes |
| React.js | User interface |
| JavaScript | Application logic |
| CSS | Styling |
| Supabase PostgreSQL | Cloud database |
| Lucide React | Icons |
| Vercel | Application deployment |
| GitHub | Source code management |

## System Configuration

The common CloudWise system parameters are:

| Parameter | Value |
|---|---:|
| Target Utilisation | 70% |
| Minimum Instances | 1 |
| Scale-Up Delay | 1 hour |
| Monthly Billing Hours | 720 |
| On-Premise Amortisation | 36 months |

These values are maintained in:

`src/lib/config.js`

**Instance calculation:**

Required instances = Ceiling (Requests per second / (Instance capacity × Target utilisation))

The minimum instance count is always 1.

## Cloud Pricing Configuration

The application uses the fictional ABES rate card provided in the problem statement.

| Resource | Configuration | Price |
|---|---|---:|
| IaaS Small | 2 vCPU, 4 GB RAM | ₹4/hour |
| IaaS Medium | 4 vCPU, 8 GB RAM | ₹8/hour |
| IaaS Large | 8 vCPU, 16 GB RAM | ₹16/hour |
| Reserved IaaS | 40% discount | 40% off |
| PaaS | Per instance | ₹6/hour |
| SaaS | Per user | ₹150/month |
| Storage | Per GB | ₹2/month |
| Data Transfer Out | Per GB | ₹5 |
| On-Premise Server | One-time cost | ₹2,40,000 |
| On-Premise Maintenance | Monthly | ₹3,000 |

## Recommendation Logic – How We Decide

CloudWise evaluates workload requirements using the following considerations:

- **OS-level control:** Workloads requiring operating-system-level control are considered for IaaS or On-Premise.
- **Campus data requirement:** Workloads that must remain on campus are evaluated for an On-Premise deployment.
- **Managed infrastructure:** PaaS is considered when the user does not require OS-level control.
- **Ready-to-use software:** SaaS is considered when a managed application service meets the workload requirements.
- **Cost comparison:** Estimated monthly costs help compare the available service models.

The recommendation is based on workload inputs and the application's decision rules.

## Project Structure

```text
cloud/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── estimate/
│   │   │   │   └── route.js
│   │   │   ├── health/
│   │   │   │   └── route.js
│   │   │   └── scenarios/
│   │   │       └── route.js
│   │   ├── about/
│   │   ├── cost/
│   │   ├── scaling/
│   │   ├── settings/
│   │   ├── workload/
│   │   ├── scenarios/
│   │   ├── scenario/[id]/
│   │   ├── health/
│   │   │   └── route.js
│   │   └── page.js
│   └── lib/
│       ├── calculator.js
│       ├── config.js
│       └── supabase.js
├── public/
├── .env.local
├── package.json
└── README.md
```

## Application Architecture

```mermaid
flowchart TD
    A[User] --> B[Next.js Application]
    B --> C[Workload Analysis]
    C --> D[Recommendation Engine]
    C --> E[Cost Calculator]
    C --> F[Auto Scaling Simulator]
    D --> G[Results Dashboard]
    E --> G
    F --> G
    G --> H[Scenario Management]
    H --> I[Supabase PostgreSQL]
    B --> J[REST API]
    J --> E
```

### Cloud Service Placement

| Layer | Technology | Responsibility |
|---|---|---|
| Frontend | Next.js / React | User interface |
| Backend | Next.js API Routes | Calculations and API requests |
| Database | Supabase PostgreSQL | Saved scenarios |
| Hosting | Vercel | Application deployment |
| Source Control | GitHub | Code repository |

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Shivam83404/cloud.git
cd cloud
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env.local` file in the project root.

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
```

Replace the placeholders with your own Supabase project credentials.

**Security:** Never commit `.env.local` or private credentials to GitHub.

### 4. Run the Application

```bash
npm run dev
```

Open:

`http://localhost:3000`

### 5. Production Build

```bash
npm run build
```

## Database

CloudWise uses Supabase PostgreSQL to store saved scenarios.

The scenarios table stores:

- Scenario ID
- Scenario Name
- Workload Configuration
- Calculation Results
- Creation Timestamp

Each saved scenario has a unique ID that can be used to open its individual page.

**Security note:** Use only non-sensitive test data. Production use should include authentication and suitable user-specific Row Level Security policies.

## REST API Documentation

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/estimate` | Calculates recommendations and cost estimates |
| GET | `/api/scenarios` | Retrieves saved scenarios |
| POST | `/api/scenarios` | Saves a new scenario |
| GET | `/api/health` | Checks API health |
| GET | `/health` | Checks application health and hackathon details |

### Estimate API

**Request:**

```http
POST /api/estimate
Content-Type: application/json
```

**Example JSON:**

```json
{
  "users": 800,
  "storage": 100,
  "dataOut": 50,
  "osControl": "No",
  "campusData": "No",
  "traffic": [
    20, 15, 10, 10, 10, 15,
    30, 60, 100, 150, 180, 200,
    180, 160, 140, 120, 100, 80,
    60, 50, 40, 30, 25, 20
  ]
}
```

The API returns workload recommendations and cost estimates for the supported service models.

### Health Endpoint

**Endpoint:**

`GET /health`

The endpoint provides application status and hackathon identification details.

Expected response:

```json
{
  "status": "OK",
  "message": "CloudWise backend is healthy",
  "roll_no": "2500320101077",
  "personal_variant": "77",
  "problem": 2,
  "commit": "..."
}
```

## Deployment

CloudWise uses Vercel for application hosting and Supabase for database services.

Deployment steps:

1. Push the project to GitHub.
2. Import the GitHub repository into Vercel.
3. Configure the Supabase environment variables in Vercel.
4. Deploy the Next.js application.
5. Verify the application and API endpoints.
6. Check the `/health` endpoint.

## Live Project Links

- **GitHub Repository:** https://github.com/Shivam83404/cloud
- **Live Application:** https://cloud-e479fc2ns-cloudwise4.vercel.app
- **Health Endpoint:** https://cloud-e479fc2ns-cloudwise4.vercel.app/health
- **Demo Video:** Add your final demo video link here.

## Zero-Cost Deployment

The project is intended to use free-tier services for the hackathon.

| Service | Purpose |
|---|---|
| Vercel Free Tier | Application hosting |
| Supabase Free Tier | PostgreSQL database |
| GitHub | Source code hosting |

Actual usage must remain within the respective free-tier limits. No paid upgrade or billing should be enabled for the hackathon deployment.

## Scaling to 800 Users

CloudWise uses workload traffic patterns and the configured instance capacity to estimate infrastructure requirements.

For a workload of 800 users, the application can:

- Analyse the hourly traffic pattern.
- Estimate the required instance count.
- Compare fixed and elastic provisioning.
- Calculate estimated monthly infrastructure costs.
- Display potential over-provisioning and SLA breach hours.

These are simulated estimates based on the problem statement's rate card, not measurements of actual production traffic.

## Project Objective

The objective of CloudWise is to simplify cloud adoption decisions by helping users understand infrastructure requirements, compare service models, estimate costs, and analyse scaling behaviour.

CloudWise aims to make cloud planning more understandable, transparent, and cost-effective.

## Hackathon Submission

- **Hackathon:** ABES Cloud Hackathon 2026
- **Problem:** Problem 2 – CloudWise
- **Roll Number:** 2500320101077
- **Personal Variant:** 77
- **GitHub:** https://github.com/Shivam83404/cloud
- **Live Application:** https://cloud-e479fc2ns-cloudwise4.vercel.app
- **Health Endpoint:** https://cloud-e479fc2ns-cloudwise4.vercel.app/health
- **Demo Video:** Add final video link.
- **Architecture Diagram:** Included above.

### Declaration

**AI Tools Declaration:** Add an accurate declaration of the AI tools used and how they assisted in this project.

**Original Work Declaration:** The submitted implementation and explanation should reflect my own work and my understanding of the project.

---

*CloudWise – Make Smarter Cloud Decisions.*