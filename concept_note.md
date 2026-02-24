# GHANA SPORTS DEVELOPMENT PROJECT (GSDP)

## CONCEPT NOTE

---

## 1. Project Title

**Ghana Sports Development Project (GSDP)**
_Building a Sustainable Pathway to Global Excellence through Grassroots Sports Development_

---

## 2. Background and Rationale

Ghana has a long-standing reputation as a powerhouse of sporting talent in Africa, particularly in football, athletics, boxing, and other competitive disciplines. Despite this potential, the country continues to face structural challenges that limit the discovery, nurturing, and global exposure of young athletes.

Key challenges include:

- Weak grassroots talent identification systems
- Inadequate and poorly maintained community sports facilities
- Lack of athlete performance data and tracking
- Limited access to qualified coaches and trainers
- Fragmented competition structures
- Minimal exposure to international opportunities

As a result, many talented athletes are lost early, underdeveloped, or unable to progress beyond the local level. There is an urgent need for a coordinated, data-driven, and inclusive system that connects grassroots sports to national and global opportunities.

The Ghana Sports Development Project (GSDP) seeks to address these gaps by creating an integrated national sports development ecosystem powered by technology, partnerships, and sustainable investment.

---

## 3. Project Goal

To develop a sustainable, technology-enabled sports development system that identifies, nurtures, and promotes Ghanaian sports talent from grassroots to the global stage.

---

## 4. Specific Objectives

1. To identify and register grassroots sports talent across schools and communities in Ghana.
2. To establish a national digital database of athletes, coaches, and sports facilities.
3. To improve access to quality coaching, training, and competition opportunities.
4. To strengthen community and school sports infrastructure through data-driven planning and partnerships.
5. To create structured pathways for national and international exposure of Ghanaian athletes.
6. To attract sponsorship, investment, and development funding into grassroots sports.

---

## 5. Target Beneficiaries

### Primary Beneficiaries

- Children and youth athletes (ages 8–25)
- School sports teams
- Community sports academies

### Secondary Beneficiaries

- Coaches and trainers
- Sports federations
- Local communities
- Government institutions
- Sponsors, NGOs, and development partners

---

## 6. Project Components

### 6.1 Grassroots Talent Identification and Registration

- Digital registration of athletes through schools, academies, and community programs
- Creation of individual athlete profiles including bio-data, sport, position, performance metrics, and media
- Continuous performance tracking and progress monitoring

---

### 6.2 Sports Facilities Mapping and Development

- Nationwide mapping of sports facilities using GPS and digital records
- Facility profiling including condition, capacity, and upgrade needs
- Data to support targeted infrastructure development and maintenance

---

### 6.3 Coach and Trainer Development Network

- Registration and verification of coaches and trainers
- Documentation of certifications and experience
- Coach-athlete matching and training session management
- Performance assessment and reporting tools

---

### 6.4 Structured Competitions and Leagues

- Organization of district, regional, and national competitions
- Digital management of fixtures, results, and rankings
- Standardized age-based and performance-based competition formats

---

### 6.5 Talent Exposure and Global Linkages

- Digital scouting dashboards for local and international scouts
- Athlete highlight videos and performance analytics
- Partnerships with international clubs, academies, and agents
- Virtual showcases and talent trials

---

### 6.6 Sponsorship and Funding Mechanism

- Athlete sponsorship programs
- Facility and tournament sponsorship packages
- Transparent funding tracking and impact reporting
- Scholarship and athlete welfare support systems

---

## 7. Implementation Strategy

### Phase 1: Pilot Implementation (Year 1)

- Focus on one priority sport (e.g. Football or Athletics)
- Pilot in selected regions
- Develop and deploy the digital platform
- Register initial athletes, schools, coaches, and facilities

### Phase 2: Expansion (Years 2–3)

- Scale to additional regions
- Introduce more sports disciplines
- Expand partnerships with federations and sponsors

### Phase 3: National and Global Integration (Years 4–5)

- Full nationwide coverage
- Integration with international scouting networks
- Position Ghana as a global hub for sports talent development

---

## 8. Institutional Framework and Partnerships

The project will be implemented through a multi-stakeholder partnership framework involving:

- Ministry of Youth and Sports
- Ghana Education Service (GES)
- National Sports Federations
- Local Government Authorities
- Private sector sponsors
- NGOs and international development partners

---

## 9. Sustainability Strategy

The long-term sustainability of GSDP will be ensured through:

- Government and institutional subscriptions
- Sponsorship and partnership agreements
- Premium services for academies and scouts
- Data and analytics services
- Public-private partnership (PPP) models

---

## 10. Expected Outcomes

- Increased identification and development of young sports talent
- Improved quality and accessibility of sports facilities
- Stronger grassroots-to-elite athlete development pathways
- Enhanced national and international visibility of Ghanaian athletes
- Increased investment in grassroots sports

---

## 11. Monitoring and Evaluation

- Regular data collection and performance analysis
- Athlete progress and competition outcomes tracking
- Facility usage and development indicators
- Sponsor and partner impact reports

---

## 12. Conclusion

The Ghana Sports Development Project represents a transformative approach to sports development in Ghana. By combining grassroots engagement, technology, structured competitions, and strategic partnerships, the project will unlock Ghana’s vast sporting potential and position the nation as a consistent global exporter of elite sports talent.

GSDP is not just a sports project—it is a national development initiative that empowers youth, strengthens communities, and builds a sustainable future for Ghanaian sports.

---

_Prepared for stakeholders, partners, and investors interested in the development of sports in Ghana._

---

## 13. System Architecture and Technology Stack

### 13.1 Architecture Overview

The Ghana Sports Development Project (GSDP) will be implemented as a **cloud-based, modular, and scalable digital platform** designed to support nationwide usage, offline-first data capture, and future international integration.

The system follows a **multi-tier architecture** consisting of:

- Client Applications (Web & Mobile)
- API & Application Layer
- Data & Analytics Layer
- Integration & External Services Layer
- Security & Governance Layer

This architecture ensures scalability, resilience, and adaptability as the platform grows from pilot to national deployment.

---

### 13.2 Client Applications (Frontend Layer)

**Primary Interfaces:**

- Web Application (Admin, Federations, Scouts, Sponsors)
- Mobile Application (Athletes, Coaches, Field Officers)

**Recommended Technologies:**

- Web: React.js or Next.js
- Mobile: Flutter or React Native (Android-first)
- Styling: Tailwind CSS
- Offline Support: Local storage & background sync

**Key Features:**

- Athlete, coach, and facility registration
- Competition management dashboards
- Sponsor and scout portals
- Offline data capture for rural areas

---

### 13.3 Application & API Layer (Backend)

**Architecture Style:**

- Modular Monolith (MVP) evolving into Microservices

**Core Services:**

- Authentication & Role Management
- Athlete & Talent Management Service
- Facilities & Infrastructure Service
- Competition & Results Service
- Sponsorship & Funding Service
- Media & Content Management Service
- Reporting & Analytics Service

**Recommended Technologies:**

- Backend Framework: Node.js (NestJS or Express)
- API Type: REST (with future GraphQL support)
- Authentication: JWT + Role-Based Access Control (RBAC)

---

### 13.4 Data Layer

**Primary Databases:**

- Relational Database (Core Data): PostgreSQL or MySQL
- NoSQL Database (Media & Logs): MongoDB or Firebase
- Cache Layer: Redis

**Data Types Managed:**

- Athlete profiles & performance records
- Coach credentials
- Facility geolocation and condition data
- Competition fixtures & results
- Sponsorship transactions

---

### 13.5 Media, Video, and Storage

**Purpose:**

- Athlete highlight videos
- Facility images
- Documents & certifications

**Recommended Solutions:**

- Cloud Storage: AWS S3, Google Cloud Storage, or Supabase Storage
- CDN: Cloudflare
- Video Streaming: Adaptive streaming with compression

---

### 13.6 Analytics & Reporting Layer

**Capabilities:**

- Athlete performance trends
- Talent progression tracking
- Facility usage reports
- Sponsorship impact dashboards

**Tools:**

- Data Processing: Python (Pandas)
- Visualization: Metabase, Power BI, or custom dashboards
- Export Formats: PDF, CSV, Excel

---

### 13.7 Integration Layer

**External Integrations:**

- Payment Systems (Mobile Money & Bank APIs)
- GIS & Mapping Services (Google Maps / OpenStreetMap)
- Messaging & Notifications (SMS, Email, WhatsApp)
- Government & Federation systems (future integration)

---

### 13.8 Security & Compliance Layer

**Security Measures:**

- Role-based access control (Athlete, Coach, Admin, Scout, Sponsor)
- Data encryption (at rest and in transit)
- Secure media access permissions
- Audit logs and activity tracking

**Compliance Considerations:**

- Ghana Data Protection Act
- Child data protection and consent management

---

### 13.9 Deployment & DevOps

**Infrastructure:**

- Cloud Hosting: AWS, Google Cloud, or Azure
- Containerization: Docker
- CI/CD: GitHub Actions or GitLab CI
- Monitoring: Prometheus & Grafana

**Environment Strategy:**

- Development
- Staging
- Production

---

### 13.10 Scalability and Future Enhancements

- Migration to microservices as usage grows
- AI-assisted talent analytics and predictions
- Wearable & IoT data integration
- International multi-country expansion
- Open APIs for third-party sports platforms

---

**This system architecture ensures that GSDP is secure, scalable, and capable of supporting Ghana’s long-term sports development vision while remaining practical for phased implementation.**

---

## 14. Core Database Schema and Entities (MVP Level)

The following schema outlines the foundational database structure for the MVP phase. The design follows relational database principles (PostgreSQL/MySQL) with clear foreign key relationships.

---

### 14.1 Users Table

Stores all authenticated system users.

**users**

- id (UUID, Primary Key)
- full_name (VARCHAR)
- email (VARCHAR, Unique)
- phone_number (VARCHAR)
- password_hash (TEXT)
- role (ENUM: athlete, coach, school_admin, federation_admin, scout, sponsor, system_admin)
- status (ENUM: active, suspended, pending)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)

---

### 14.2 Athletes

**athletes**

- id (UUID, Primary Key)
- user_id (UUID, FK → users.id)
- date_of_birth (DATE)
- gender (ENUM)
- primary_sport_id (FK → sports.id)
- primary_position (VARCHAR)
- height_cm (INTEGER)
- weight_kg (INTEGER)
- guardian_name (VARCHAR)
- guardian_contact (VARCHAR)
- region (VARCHAR)
- district (VARCHAR)
- profile_status (ENUM: active, inactive, graduated)
- created_at (TIMESTAMP)

---

### 14.3 Coaches

**coaches**

- id (UUID, Primary Key)
- user_id (UUID, FK → users.id)
- certification_level (VARCHAR)
- years_experience (INTEGER)
- primary_sport_id (FK → sports.id)
- affiliated_academy_id (FK → academies.id, Nullable)
- region (VARCHAR)
- verification_status (ENUM: pending, verified, rejected)
- created_at (TIMESTAMP)

---

### 14.4 Sports

**sports**

- id (UUID, Primary Key)
- name (VARCHAR)
- category (VARCHAR)
- created_at (TIMESTAMP)

---

### 14.5 Schools

**schools**

- id (UUID, Primary Key)
- name (VARCHAR)
- region (VARCHAR)
- district (VARCHAR)
- contact_person (VARCHAR)
- contact_phone (VARCHAR)
- created_at (TIMESTAMP)

---

### 14.6 Academies

**academies**

- id (UUID, Primary Key)
- name (VARCHAR)
- sport_id (FK → sports.id)
- region (VARCHAR)
- district (VARCHAR)
- registration_number (VARCHAR)
- contact_phone (VARCHAR)
- verification_status (ENUM: pending, verified)
- created_at (TIMESTAMP)

---

### 14.7 Facilities

**facilities**

- id (UUID, Primary Key)
- name (VARCHAR)
- facility_type (ENUM: pitch, court, track, gym, multipurpose)
- sport_id (FK → sports.id)
- region (VARCHAR)
- district (VARCHAR)
- gps_latitude (DECIMAL)
- gps_longitude (DECIMAL)
- condition_rating (INTEGER 1–5)
- capacity (INTEGER)
- owner_type (ENUM: school, community, private, government)
- created_at (TIMESTAMP)

---

### 14.8 Athlete Performance Records

**performance_records**

- id (UUID, Primary Key)
- athlete_id (FK → athletes.id)
- competition_id (FK → competitions.id)
- metric_name (VARCHAR)
- metric_value (VARCHAR)
- recorded_by (FK → users.id)
- recorded_at (TIMESTAMP)

---

### 14.9 Competitions

**competitions**

- id (UUID, Primary Key)
- name (VARCHAR)
- sport_id (FK → sports.id)
- level (ENUM: district, regional, national)
- start_date (DATE)
- end_date (DATE)
- hosting_facility_id (FK → facilities.id)
- status (ENUM: upcoming, ongoing, completed)
- created_at (TIMESTAMP)

---

### 14.10 Teams

**teams**

- id (UUID, Primary Key)
- name (VARCHAR)
- sport_id (FK → sports.id)
- school_id (FK → schools.id, Nullable)
- academy_id (FK → academies.id, Nullable)
- coach_id (FK → coaches.id)
- created_at (TIMESTAMP)

---

### 14.11 Team Members

**team_members**

- id (UUID, Primary Key)
- team_id (FK → teams.id)
- athlete_id (FK → athletes.id)
- joined_at (TIMESTAMP)

---

### 14.12 Sponsorships

**sponsorships**

- id (UUID, Primary Key)
- sponsor_user_id (FK → users.id)
- athlete_id (FK → athletes.id, Nullable)
- facility_id (FK → facilities.id, Nullable)
- competition_id (FK → competitions.id, Nullable)
- amount (DECIMAL)
- sponsorship_type (ENUM: athlete, facility, competition)
- status (ENUM: pledged, active, completed)
- created_at (TIMESTAMP)

---

### 14.13 Media Assets

**media_assets**

- id (UUID, Primary Key)
- owner_type (ENUM: athlete, facility, competition)
- owner_id (UUID)
- media_type (ENUM: image, video, document)
- file_url (TEXT)
- uploaded_by (FK → users.id)
- uploaded_at (TIMESTAMP)

---

## 14.14 Key Relationships Summary

- One user can be one athlete or coach.
- One sport can have many athletes, coaches, facilities, and competitions.
- One competition can have many performance records.
- One team can have many athletes.
- Sponsorships can target athletes, facilities, or competitions.

---

This schema forms the foundation for the MVP and can be expanded with analytics, injury tracking, scouting reports, wearable integrations, and AI performance modules in later phases.

---

## 15. Full SQL Schema (PostgreSQL – MVP Version)

```sql
-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ==========================
-- USERS TABLE
-- ==========================
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    full_name VARCHAR(150) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    phone_number VARCHAR(20),
    password_hash TEXT NOT NULL,
    role VARCHAR(30) NOT NULL CHECK (role IN ('athlete','coach','school_admin','federation_admin','scout','sponsor','system_admin')),
    status VARCHAR(20) DEFAULT 'active' CHECK (status IN ('active','suspended','pending')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ==========================
-- SPORTS
-- ==========================
CREATE TABLE sports (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(100) NOT NULL,
    category VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ==========================
-- SCHOOLS
-- ==========================
CREATE TABLE schools (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(150) NOT NULL,
    region VARCHAR(100),
    district VARCHAR(100),
    contact_person VARCHAR(150),
    contact_phone VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ==========================
-- ACADEMIES
-- ==========================
CREATE TABLE academies (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(150) NOT NULL,
    sport_id UUID REFERENCES sports(id) ON DELETE SET NULL,
    region VARCHAR(100),
    district VARCHAR(100),
    registration_number VARCHAR(100),
    contact_phone VARCHAR(20),
    verification_status VARCHAR(20) DEFAULT 'pending' CHECK (verification_status IN ('pending','verified')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ==========================
-- ATHLETES
-- ==========================
CREATE TABLE athletes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID UNIQUE REFERENCES users(id) ON DELETE CASCADE,
    date_of_birth DATE,
    gender VARCHAR(20),
    primary_sport_id UUID REFERENCES sports(id) ON DELETE SET NULL,
    primary_position VARCHAR(100),
    height_cm INTEGER,
    weight_kg INTEGER,
    guardian_name VARCHAR(150),
    guardian_contact VARCHAR(20),
    region VARCHAR(100),
    district VARCHAR(100),
    profile_status VARCHAR(20) DEFAULT 'active' CHECK (profile_status IN ('active','inactive','graduated')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ==========================
-- COACHES
-- ==========================
CREATE TABLE coaches (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID UNIQUE REFERENCES users(id) ON DELETE CASCADE,
    certification_level VARCHAR(100),
    years_experience INTEGER,
    primary_sport_id UUID REFERENCES sports(id) ON DELETE SET NULL,
    affiliated_academy_id UUID REFERENCES academies(id) ON DELETE SET NULL,
    region VARCHAR(100),
    verification_status VARCHAR(20) DEFAULT 'pending' CHECK (verification_status IN ('pending','verified','rejected')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ==========================
-- FACILITIES
-- ==========================
CREATE TABLE facilities (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(150) NOT NULL,
    facility_type VARCHAR(30) CHECK (facility_type IN ('pitch','court','track','gym','multipurpose')),
    sport_id UUID REFERENCES sports(id) ON DELETE SET NULL,
    region VARCHAR(100),
    district VARCHAR(100),
    gps_latitude DECIMAL(10,8),
    gps_longitude DECIMAL(11,8),
    condition_rating INTEGER CHECK (condition_rating BETWEEN 1 AND 5),
    capacity INTEGER,
    owner_type VARCHAR(30) CHECK (owner_type IN ('school','community','private','government')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ==========================
-- COMPETITIONS
-- ==========================
CREATE TABLE competitions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(150) NOT NULL,
    sport_id UUID REFERENCES sports(id) ON DELETE CASCADE,
    level VARCHAR(30) CHECK (level IN ('district','regional','national')),
    start_date DATE,
    end_date DATE,
    hosting_facility_id UUID REFERENCES facilities(id) ON DELETE SET NULL,
    status VARCHAR(30) DEFAULT 'upcoming' CHECK (status IN ('upcoming','ongoing','completed')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ==========================
-- TEAMS
-- ==========================
CREATE TABLE teams (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(150) NOT NULL,
    sport_id UUID REFERENCES sports(id) ON DELETE CASCADE,
    school_id UUID REFERENCES schools(id) ON DELETE SET NULL,
    academy_id UUID REFERENCES academies(id) ON DELETE SET NULL,
    coach_id UUID REFERENCES coaches(id) ON DELETE SET NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ==========================
-- TEAM MEMBERS
-- ==========================
CREATE TABLE team_members (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    team_id UUID REFERENCES teams(id) ON DELETE CASCADE,
    athlete_id UUID REFERENCES athletes(id) ON DELETE CASCADE,
    joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(team_id, athlete_id)
);

-- ==========================
-- PERFORMANCE RECORDS
-- ==========================
CREATE TABLE performance_records (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    athlete_id UUID REFERENCES athletes(id) ON DELETE CASCADE,
    competition_id UUID REFERENCES competitions(id) ON DELETE CASCADE,
    metric_name VARCHAR(100),
    metric_value VARCHAR(100),
    recorded_by UUID REFERENCES users(id) ON DELETE SET NULL,
    recorded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ==========================
-- SPONSORSHIPS
-- ==========================
CREATE TABLE sponsorships (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    sponsor_user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    athlete_id UUID REFERENCES athletes(id) ON DELETE SET NULL,
    facility_id UUID REFERENCES facilities(id) ON DELETE SET NULL,
    competition_id UUID REFERENCES competitions(id) ON DELETE SET NULL,
    amount DECIMAL(12,2),
    sponsorship_type VARCHAR(30) CHECK (sponsorship_type IN ('athlete','facility','competition')),
    status VARCHAR(20) DEFAULT 'pledged' CHECK (status IN ('pledged','active','completed')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ==========================
-- MEDIA ASSETS
-- ==========================
CREATE TABLE media_assets (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    owner_type VARCHAR(30) CHECK (owner_type IN ('athlete','facility','competition')),
    owner_id UUID NOT NULL,
    media_type VARCHAR(20) CHECK (media_type IN ('image','video','document')),
    file_url TEXT NOT NULL,
    uploaded_by UUID REFERENCES users(id) ON DELETE SET NULL,
    uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ==========================
-- INDEXES FOR PERFORMANCE
-- ==========================
CREATE INDEX idx_athlete_sport ON athletes(primary_sport_id);
CREATE INDEX idx_competition_sport ON competitions(sport_id);
CREATE INDEX idx_facility_sport ON facilities(sport_id);
CREATE INDEX idx_performance_athlete ON performance_records(athlete_id);
CREATE INDEX idx_team_members_team ON team_members(team_id);
```

---

## 16. ER Diagram (Visual Schema Representation)

Below is a simplified visual Entity-Relationship (ER) diagram representation of the MVP database structure.

```
                     ┌──────────────┐
                     │    sports    │
                     └──────┬───────┘
                            │
        ┌───────────────────┼────────────────────┐
        │                   │                    │
┌──────────────┐   ┌──────────────┐     ┌──────────────┐
│   athletes   │   │    coaches   │     │  facilities  │
└──────┬───────┘   └──────┬───────┘     └──────┬───────┘
       │                   │                    │
       │                   │                    │
       │           ┌──────────────┐             │
       │           │   academies  │             │
       │           └──────────────┘             │
       │                                         │
       │                                         │
┌──────────────┐                         ┌──────────────┐
│ performance  │                         │ competitions │
│   records    │                         └──────┬───────┘
└──────┬───────┘                                │
       │                                        │
       │                                        │
   ┌──────────────┐                       ┌──────────────┐
   │     teams    │───────────────────────│  facilities  │
   └──────┬───────┘                       └──────────────┘
          │
          │
   ┌──────────────┐
   │ team_members │
   └──────────────┘

users (1) ────< (1) athletes
users (1) ────< (1) coaches
users (1) ────< (many) sponsorships

athletes (1) ────< (many) performance_records
competitions (1) ────< (many) performance_records

sports (1) ────< athletes, coaches, facilities, competitions, teams

teams (1) ────< team_members >──── (1) athletes
```

Legend:

- (1) = One
- < (many) = One-to-Many relationship
- > ────< = Many-to-Many relationship (via junction table)

---

## 17. API Endpoint Specifications (REST – MVP)

Base URL:

```
/api/v1
```

Authentication: JWT Bearer Token

---

### 17.1 Authentication

POST /auth/register
POST /auth/login
POST /auth/refresh
POST /auth/logout

---

### 17.2 Users

GET /users
GET /users/{id}
PATCH /users/{id}
DELETE /users/{id}

---

### 17.3 Athletes

POST /athletes
GET /athletes
GET /athletes/{id}
PATCH /athletes/{id}
DELETE /athletes/{id}

Filtering examples:
GET /athletes?sport=football&region=Greater+Accra&age_min=12&age_max=17

---

### 17.4 Coaches

POST /coaches
GET /coaches
GET /coaches/{id}
PATCH /coaches/{id}

---

### 17.5 Sports

POST /sports
GET /sports
GET /sports/{id}
PATCH /sports/{id}

---

### 17.6 Schools

POST /schools
GET /schools
GET /schools/{id}
PATCH /schools/{id}

---

### 17.7 Academies

POST /academies
GET /academies
GET /academies/{id}
PATCH /academies/{id}

---

### 17.8 Facilities

POST /facilities
GET /facilities
GET /facilities/{id}
PATCH /facilities/{id}

Geo query example:
GET /facilities?lat=5.6037&lng=-0.1870&radius=10km

---

### 17.9 Competitions

POST /competitions
GET /competitions
GET /competitions/{id}
PATCH /competitions/{id}

---

### 17.10 Teams

POST /teams
GET /teams
GET /teams/{id}
PATCH /teams/{id}

---

### 17.11 Team Members

POST /teams/{team_id}/members
DELETE /teams/{team_id}/members/{athlete_id}
GET /teams/{team_id}/members

---

### 17.12 Performance Records

POST /performance-records
GET /performance-records?athlete_id={id}
GET /performance-records/{id}

---

### 17.13 Sponsorships

POST /sponsorships
GET /sponsorships
GET /sponsorships/{id}
PATCH /sponsorships/{id}

---

### 17.14 Media Uploads

POST /media/upload
GET /media/{id}
DELETE /media/{id}

---

### 17.15 Role-Based Access Control (RBAC) Summary

- Athletes: Manage own profile, view competitions, upload media.
- Coaches: Manage teams, record performance metrics.
- School/Admin: Manage school teams and facilities.
- Federation Admin: Manage competitions and approvals.
- Scouts: Read-only access to athlete profiles and media.
- Sponsors: View sponsorship dashboards and reports.
- System Admin: Full access.

---

This API structure supports modular scaling, mobile-first development, and future microservice separation while maintaining MVP simplicity.
