# 🌱 Green Ledger  
### Blockchain-Backed Renewable Energy Certification Platform

---

## 📌 Overview

**Green Ledger** is a full-stack web application designed to bring **transparency, trust, and traceability** to renewable energy production.

It enables energy producers to register renewable assets and receive **digitally verifiable Renewable Energy Certificates (RECs)** backed by a simulated blockchain hashing mechanism.

The platform bridges the gap between **energy producers and regulatory verification systems**, ensuring authenticity and accountability in green energy reporting.

---

## 🎯 Objectives

- Promote adoption of renewable energy sources  
- Provide a transparent certification mechanism  
- Ensure verifiable and tamper-proof energy records  
- Digitize and streamline the certification lifecycle  

---

## ⚙️ System Architecture

Green Ledger follows a **modern full-stack architecture**:

- **Frontend**: React + TypeScript (SPA architecture)
- **Backend Services**: Supabase (BaaS)
- **Authentication**: Role-based (Admin & Producer)
- **Database**: PostgreSQL (via Supabase)
- **Storage**: Supabase Storage (images & documents)
- **State Management**: TanStack Query
- **Routing**: React Router v6

---

## 🛠 Tech Stack

| Category        | Technology |
|----------------|----------|
| Frontend       | React 18, TypeScript, Vite |
| UI Components  | shadcn-ui (Radix UI) |
| Styling        | Tailwind CSS |
| Backend        | Supabase |
| State Mgmt     | TanStack Query |
| Routing        | React Router |

---

## 🚀 Core Features

### 👤 Producer Dashboard

- Register renewable energy sources (Solar, Wind, Hydro, Biomass, Geothermal)
- Provide detailed metadata (capacity, location, type)
- Upload supporting images and documents
- Track application status:
  - Pending  
  - Approved  
  - Rejected  
- View and download issued certificates  
- Verify blockchain hash for authenticity  

---

### 🛠 Admin Dashboard

- Manage and verify registered producers  
- Review submitted energy installations  
- Validate supporting documents and images  
- Approve or reject applications  
- Issue Renewable Energy Certificates  
- Monitor system-wide certification activity  

---

### 📜 Certification System

- Generate **digitally signed certificates**
- Unique certificate ID for traceability  
- Simulated **blockchain hash verification**  
- Includes:
  - Producer details  
  - Energy type  
  - Installed capacity  
  - Issue date  
- Printable and verifiable format  

---

## 🗄 Database Design

Managed using **Supabase (PostgreSQL)**:

### Tables:

- **Users** → Authentication & roles  
- **Producers** → Registration details + verification status  
- **Energy Sources** → Installation data (type, capacity, images, coordinates)  
- **Certificates** → Issued RECs with blockchain hashes  

---

## 🔐 Authentication & Authorization

- Email-based authentication (Supabase Auth)  
- Role-based access control:
  - **Producer** → Register & track energy sources  
  - **Admin** → Verify, approve, issue certificates  

---

## 🔄 User Workflow

### 🧑‍🌾 Producer Flow
1. Register / Login  
2. Add renewable energy source  
3. Upload proof (images/docs)  
4. Wait for admin verification  
5. Receive Renewable Energy Certificate  

---

### 🧑‍💼 Admin Flow
1. Login as Admin  
2. Review submitted applications  
3. Verify authenticity  
4. Approve / Reject submissions  
5. Issue certificates  

---

## 🌍 Real-World Impact

Green Ledger can be used by:

- Renewable energy companies  
- Government regulatory bodies  
- Environmental organizations  
- Carbon credit marketplaces  

It helps create a **transparent and auditable ecosystem** for sustainable energy tracking.

---

## 📦 Installation & Setup

### 1️⃣ Clone the repository
```bash
git clone https://github.com/YOUR_USERNAME/green-ledger.git
