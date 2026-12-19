# CloudWise – Smart Cloud Cost & Service Model Advisor

CloudWise is a cloud decision-support platform that helps users select the right cloud service model and estimate infrastructure costs based on their workload requirements.



It compares IaaS, PaaS, SaaS, and On-Premise solutions while providing cost analysis, auto-scaling simulation, and scenario management.

## 🚀 Key Features

- **Workload Analysis:** Enter users, storage, data transfer, traffic patterns, OS control, and campus data requirements.
- **Smart Recommendations:** Recommends a suitable service model and deployment model based on workload requirements.
- **Cost Calculator:** Compares five infrastructure options:
  - On-Demand IaaS
  - Reserved IaaS
  - PaaS
  - SaaS
  - On-Premise
- **Cost Breakdown:** Displays compute, storage, and data-transfer costs separately.
- **Break-Even Analysis:** Compares cumulative costs over 36 months.
- **Auto-Scaling Simulator:** Simulates hourly instance requirements, fixed provisioning, over-provisioning, and SLA breach hours.
- **Scenario Management:** Saves workload scenarios in Supabase.
- **Scenario Comparison:** Compares two saved scenarios side by side.
- **Shareable Scenarios:** Provides individual scenario pages using unique IDs.
- **PDF Export:** Allows users to export cost analysis as a PDF.

## 🛠️ Tech Stack

| Technology   | Purpose                 |
| ------------ | ----------------------- |
| Next.js      | Frontend and API routes |
| React.js     | User interface          |
| JavaScript   | Application logic       |
| CSS          | Styling                 |
| Supabase     | Cloud database          |
| Lucide React | Icons                   |
| Vercel       | Deployment              |

## ☁️ Cloud Pricing Configuration

CloudWise uses the following pricing assumptions:

| Resource               | Configuration        | Price        |
| ---------------------- | -------------------- | ------------ |
| IaaS Small             | 2 vCPU, 4 GB RAM     | ₹4/hour      |
| IaaS Medium            | 4 vCPU, 8 GB RAM     | ₹8/hour      |
| IaaS Large             | 8 vCPU, 16 GB RAM    | ₹16/hour     |
| Reserved IaaS          | Reserved pricing     | 40% discount |
| PaaS                   | Per instance         | ₹6/hour      |
| SaaS                   | Per user             | ₹150/month   |
| Storage                | Per GB               | ₹2/month     |
| Data Transfer          | Per GB               | ₹5           |
| On-Premise Server      | One-time server cost | ₹2,40,000    |
| On-Premise Maintenance | Monthly              | ₹3,000       |

### System Configuration

- Target Utilisation: 70%
- Minimum Instances: 1
- Scale-Up Delay: 1 hour
- Monthly Billing Hours: 720
- On-Premise Amortisation: 36 months

## 📁 Project Structure
```text
cloud computing/                 # Main Folder
└── cloudwise/                   # Next.js Project
    ├── src/
    │   ├── app/
    │   │   ├── api/
    │   │   │   ├── estimate/route.js
    │   │   │   ├── health/route.js
    │   │   │   └── scenarios/route.js
    │   │   ├── about/
    │   │   ├── cost/
    │   │   ├── scaling/
    │   │   ├── settings/
    │   │   ├── workload/
    │   │   ├── scenarios/
    │   │   ├── scenario/[id]/
    │   │   └── page.js
    │   └── lib/
    │       ├── calculator.js
    │       ├── config.js
    │       └── supabase.js
    ├── public/
    ├── .env.local              # Local only; not committed
    ├── package.json
    └── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Shivam83404/cloud_project.git
cd cloud_project
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env.local` file in the project root directory.

Add your Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
```

Replace the placeholder values with your actual Supabase project credentials.

**Important:** Never upload `.env.local` or private credentials to GitHub.

### 4. Run the Development Server

```bash
npm run dev
```

Open the application:

http://localhost:3000

## 🗄️ Database

CloudWise uses Supabase PostgreSQL to store saved scenarios.



The `scenarios` table stores:

- Scenario ID
- Scenario Name
- Workload Configuration
- Calculation Results
- Creation Timestamp

Each saved scenario has a unique ID that can be used to open its individual page.



**Security Note:** The current database policies are configured for demonstration purposes. Only use non-sensitive test data. Production deployment should use authentication and user-specific Row Level Security policies.

## 🔌 API Endpoints

| Method | Endpoint         | Description                                   |
| ------ | ---------------- | --------------------------------------------- |
| POST   | `/api/estimate`  | Calculates workload recommendations and costs |
| GET    | `/api/scenarios` | Retrieves saved scenarios                     |
| POST   | `/api/scenarios` | Saves a new scenario                          |
| GET    | `/api/health`    | Checks backend API health                     |

### Estimate API

**Endpoint:**
```
POST /api/estimate
```

**Example Request:**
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

The API returns a JSON response containing the recommendation and cost estimates for the supported service models.

## 🏗️ Application Architecture
```mermaid
flowchart TD
    A[User] --> B[CloudWise Next.js Application]

    B --> C[Workload Analysis]

    C --> D[Recommendation Engine]
    C --> E[Cost Calculator]
    C --> F[Auto Scaling Simulator]

    D --> G[Results Dashboard]
    E --> G
    F --> G

    G --> H[Scenario Management]
    H --> I[Supabase Database]

    B --> J[REST API]
    J --> E
```

## 🌐 Deployment

CloudWise can be deployed using Vercel and Supabase.

1. Push the project to a GitHub repository.
2. Import the repository into Vercel.
3. Add the Supabase environment variables in Vercel project settings.
4. Deploy the Next.js application.
5. Test the deployed application and API endpoints.

## 🎯 Project Objective

The main objective of CloudWise is to simplify cloud adoption decisions by helping users understand infrastructure requirements, compare service models, estimate costs, and analyse scaling behaviour.



It aims to make cloud planning more understandable, transparent, and cost-effective.

## 👨‍💻 Developed For

**ABES Cloud Hackathon 2026**



**Problem Statement:** CloudWise – Service Model and Cost Advisor

---

*CloudWise – Make Smarter Cloud Decisions.*