# Project Report
## On
## Job Portal Management System

---

## Acknowledgement
I am using this opportunity to express my gratitude to everyone who supported me throughout the course of this project. I am thankful for their aspiring guidance and friendly advice during the project work. I am sincerely grateful to them for sharing their truthful and illuminating views on a number of issues related to the project. There are many who helped me with this project and I want to thank them all from the core of my heart.

I express my warm thanks to my respected head of the division Mr.XYZ, for allowing me to use the facilities available and also help me to coordinate my project.

Furthermore, I would also like to acknowledge with much appreciation the crucial role of faculty members on this occasion.

Last but not least, I would like to thank friends who helped me assemble the project modules and gave valuable suggestions for improving this system.

----------------------

## Certificate (Sample Format)
This is to certify that the project report titled **Job Portal Management System** is a bonafide work carried out by the student under my guidance and supervision. The work submitted in this report is original and has not been submitted elsewhere for any other degree or diploma.

Guide Signature: ____________________

Head of Department Signature: ____________________

Date: ____________________

---

## Declaration
I hereby declare that this project report titled **Job Portal Management System** is my own original work and has been completed under the guidance of my faculty mentor. The facts and results embodied in this report are true to the best of my knowledge.

Student Signature: ____________________

Date: ____________________

---

## Content Index
1. Abstract
2. Introduction
3. Problem Statement
4. Objectives of the Project
5. Feasibility Study
6. Scope of the Project
7. Existing System Study
8. Proposed System
9. Requirement Analysis
10. Technology Stack
11. System Architecture
12. Module-wise Description
13. Database Design and Data Dictionary
14. API Design and Endpoint Description
15. User Interface Design
16. Security and Validation
17. Testing Strategy and Test Cases
18. Deployment and Local Setup
19. Project Management and Timeline
20. Limitations
21. Future Enhancements
22. Conclusion
23. Bibliography
24. Appendix

---

## 1. Abstract
In today’s technology-driven world, recruitment workflows are no longer limited to offline resumes, manual shortlisting, and spreadsheet-based interview tracking. Companies require scalable and efficient digital platforms to manage hiring, while candidates need reliable job discovery systems that are transparent and easy to use.

The **Job Portal Management System** developed in this project is a full-stack web-based application that connects candidates and employers through a role-driven recruitment workflow. The project focuses on solving practical hiring pain points such as job posting inefficiency, candidate tracking complexity, and communication delays.

The system provides:
- Candidate registration/login, profile completion, job browsing, filtering, bookmarking, and application submission.
- Employer registration/login, profile setup, job creation, applicant review, candidate rejection, and interview scheduling.
- A centralized database architecture for persistent records of users, jobs, applications, and interviews.

The platform has been designed with maintainability and extensibility in mind. It uses modern web technologies including React, Redux Toolkit, Express.js, and MongoDB, with JWT-based session authentication and bcrypt password hashing. The overall outcome is a practical and production-oriented project that demonstrates software engineering principles including modularity, security, validation, and user-centered design.

---

## 2. Introduction
Recruitment is one of the most critical business processes in any organization. Traditional hiring workflows often include disconnected communication channels, unstructured records, delayed status updates, and repetitive manual effort. Such inefficiencies reduce hiring speed and negatively affect both candidate experience and employer productivity.

The Job Portal Management System is developed as a centralized platform that digitizes and streamlines the complete hiring workflow from both stakeholder perspectives. The design follows a client-server architecture with clear separation of concerns:
- **Frontend** handles interaction, forms, route-level access, and user workflows.
- **Backend** handles authentication, business logic, role-based actions, and data APIs.
- **Database** stores and organizes entities with relation mapping through references.

This project aims to provide a practical implementation of:
- End-to-end recruitment flow
- Role-specific access control
- Structured data design
- Reliable API contracts
- Scalable frontend state management

The project reflects real-world engineering practices, including iterative enhancement, feature deprecation (e.g., removal of resume scoring module), and migration of authentication strategy from OTP-based to password-based login.

---

## 3. Problem Statement
The core problem addressed by this project is the lack of a unified and efficient digital hiring platform for small-to-medium organizations and direct hiring teams.

### Major Pain Points in Existing Manual/Semi-Digital Processes
- Job openings are published and tracked through fragmented channels.
- Candidate applications are hard to monitor in a structured format.
- Interview schedules are not consistently communicated and stored.
- Recruiters spend excessive time in repetitive operations.
- Candidates are often unaware of application status changes.
- Data duplication and inconsistency reduce reliability.

### Problem to Solve
Design and develop a role-based web application where:
- Employers can create and manage jobs efficiently.
- Candidates can discover and apply to relevant opportunities.
- The system can track application and interview lifecycle in a centralized database.
- Authentication and protected operations remain secure.

---

## 4. Objectives of the Project
### Primary Objectives
- Build a robust web portal connecting candidates and employers.
- Provide secure authentication and authorization.
- Enable end-to-end job application lifecycle handling.
- Improve transparency in candidate status tracking.

### Secondary Objectives
- Provide clean and responsive UI for better usability.
- Ensure modular architecture for easy maintenance.
- Support future enhancements without major redesign.
- Demonstrate complete software development lifecycle in an academic project.

### Measurable Goals
- Reduce steps required to post and apply for jobs.
- Maintain centralized records for all major hiring events.
- Ensure role-restricted access for critical routes and actions.

---

## 5. Feasibility Study
Whenever we design a new system, management usually expects a feasibility report to evaluate viability in practical conditions. The feasibility analysis is categorized into technical, economic, and operational/physical aspects.

### 5.1 Technical Feasibility
The technical stack selected for this project is suitable for web-scale CRUD + workflow management systems.

- **Frontend:** React + Vite + Redux Toolkit for reactive UI and state flow.
- **Backend:** Node.js + Express.js for RESTful API handling.
- **Database:** MongoDB + Mongoose for flexible schema and relational references.
- **Auth Security:** JWT + bcrypt.

Technical viability is confirmed because:
- APIs handle required flows (register/login, post/apply/reject/schedule).
- Data models are normalized around user-role and job lifecycle.
- UI and backend separation enables independent evolution.

### 5.2 Economic Feasibility
This project is economically feasible due to low infrastructure and licensing cost.

#### Tangible Benefits
- Reduced manual follow-up effort.
- Faster hiring operations.
- Better data retrieval and updates.

#### Intangible Benefits
- Better user confidence due to status visibility.
- Improved recruiter productivity and process discipline.
- Structured and auditable workflow records.

### 5.3 Operational / Physical Feasibility
Operationally, the system can be run on standard local development hardware and standard internet-enabled deployment hosts. Response times are acceptable for key operations such as listing jobs, loading dashboards, and posting updates.

---

## 6. Scope of the Project
The project scope includes candidate and employer interactions required for a practical recruitment portal.

### In Scope
- Candidate and employer authentication
- Candidate profile management
- Employer profile and company information management
- Job creation and listing
- Bookmarking and unbookmarking jobs
- Resume upload and job application
- Candidate shortlisting/rejection
- Interview scheduling and interview list view

### Out of Scope (Current Version)
- Enterprise multi-tenant admin panel
- AI-based ranking and recommendation engine
- End-to-end notification microservice with retries
- In-app chat between recruiter and candidate

### Beneficiaries
- Companies hiring for open positions
- Candidates searching and managing job applications
- Academic demonstration of full-stack project architecture

---

## 7. Existing System Study
In many organizations, hiring still relies on combinations of spreadsheet records, email threads, and messaging platforms. This introduces:
- high coordination overhead
- delayed status updates
- poor traceability
- data inconsistency

Common limitations in existing process:
- Job details are not standardized.
- Applicant records are duplicated or lost.
- Interview schedules are not centralized.
- Recruiter action history is not persistent.

This project addresses these gaps with centralized structured storage and role-specific workflows.

---

## 8. Proposed System
The proposed Job Portal Management System delivers a centralized and scalable recruitment process with clear role separation.

### Candidate Perspective
- Register and login
- Complete profile
- Search and filter jobs
- Bookmark jobs for later
- Apply using resume upload
- Track application and interview updates

### Employer Perspective
- Register and login
- Complete company profile
- Post and manage jobs
- Review candidates
- Reject or schedule interviews
- Monitor upcoming interviews

### System Characteristics
- Centralized persistent records
- Stateless secure API design
- Clear route-level access control
- User-friendly frontend workflows

---

## 9. Requirement Analysis

### 9.1 Functional Requirements
1. Candidate and employer must register/login with role and credentials.
2. Candidate should be able to update profile and apply to jobs.
3. Employer should be able to create, update, delete jobs.
4. Employer should be able to schedule interview for applicants.
5. Candidate should be able to see status changes.
6. User authentication token must protect private APIs.

### 9.2 Non-Functional Requirements
- Security (JWT + hashed password)
- Reliability and consistency of data updates
- Usability (simple UI and flow)
- Maintainability (modular code structure)
- Performance (responsive listing and API calls)

### 9.3 Constraints
- Local MongoDB dependency for development.
- Current email schema constraints in user models.
- Monolithic backend in current stage.

---

## 10. Technology Stack

### Frontend
- React
- Vite
- Redux Toolkit
- Tailwind CSS
- Axios

### Backend
- Node.js
- Express.js
- Mongoose
- bcrypt
- jsonwebtoken
- multer / express-fileupload

### Database
- MongoDB

### Development Tools
- VS Code
- Git and GitHub
- npm
- PowerShell / terminal tools

---

## 11. System Architecture
The project follows a layered client-server model.

### Layers
1. Presentation Layer (React UI)
2. Business Logic Layer (Express routes/controllers)
3. Data Access Layer (Mongoose models)

### Request Lifecycle
1. User sends action from frontend.
2. Axios sends API request with optional auth token.
3. Backend validates input/token.
4. Backend performs DB read/write.
5. Response returned to frontend and reflected in UI state.

### Architectural Strengths
- Separation of concerns
- Reusable API contracts
- Role-driven behavior
- Easier troubleshooting and testing

---

## 12. Module-wise Description

### 12.1 Authentication Module
- Register endpoint for candidate/employer
- Login endpoint for candidate/employer
- JWT creation and validation
- Role and profile-validity-based redirection

### 12.2 Candidate Module
- Candidate profile creation/update
- Job search and discovery
- Bookmarking
- Resume-based application
- Application status tracking

### 12.3 Employer Module
- Employer profile setup
- Job management (CRUD)
- Candidate management
- Interview scheduling and interview list

### 12.4 Job Module
- Public listing APIs with pagination and filters
- Company-wise job listing
- Job details route

### 12.5 Bookmark Module
- Candidate can store/remove bookmarked jobs
- Visual toggle state implemented in listing cards

### 12.6 Interview Module
- Employer schedules interview date, time, location
- Candidate status updated accordingly
- Employer interview dashboard shows upcoming records

---

## 13. Database Design and Data Dictionary

### 13.1 Entities
- Candidate
- Employer
- Job
- Interview

### 13.2 Candidate Collection (Key Fields)
- `mail` (unique)
- `passwordHash`
- `candname`, `contactmail`
- `education`, `location`, `field`, `experience`
- `applied[]` with status and interview details
- `valid`, `authProvider`, `lastLoginAt`

### 13.3 Employer Collection (Key Fields)
- `mail` (unique)
- `passwordHash`
- `empname`, `compname`, `compimg`
- `postedjobs[]`
- `interviews[]`
- `valid`, `authProvider`, `lastLoginAt`

### 13.4 Job Collection (Key Fields)
- `id` (uuid)
- `jtitle`, `compname`, `compimg`
- salary range fields
- `location`, `field`, `experience`
- `applicants[]`
- `appliedcount`

### 13.5 Interview Collection (Key Fields)
- `id` (uuid)
- candidate metadata
- job role
- contact mail
- date, time, location

### 13.6 Relationship Overview
- Employer posts many jobs.
- Job has many applicant records.
- Employer has many interviews.
- Candidate has many applied job statuses.

---

## 14. API Design and Endpoint Description

### Public/Authentication Endpoints
- `POST /register`
- `POST /login`
- `POST /auth`

### Candidate and Employer Profile Endpoints
- `POST /candidatedetails`
- `POST /employerdetails`
- `PATCH /updatecanddetails`
- `PATCH /updateempdetails`

### Job and Company Endpoints
- `GET /getjobs`
- `GET /bookmarks`
- `GET /searchcompany`
- `POST /postjob`
- `DELETE /deletejob/:id`

### Application and Interview Endpoints
- `POST /apply`
- `PATCH /reject`
- `POST /schedule`
- `DELETE /deletenotification/:jid`
- `DELETE /deleteinterviewnotification/:id`

### Protected Route Policy
Protected endpoints require Authorization token. Middleware verifies JWT and injects authenticated identity into request context.

---

## 15. User Interface Design
The UI follows role-specific pathways with responsive layouts.

### Major Screens
- Home page
- Job listing page
- Job detail page
- Company detail page
- Candidate profile page
- Employer profile page
- Employer candidate/interview pages

### UI Principles Applied
- Clean hierarchy and visual grouping
- Form validation and clear action buttons
- State-based rendering for loading and feedback
- Consistent navigation and predictable user flow

### UX Improvements Implemented
- Visual bookmark toggle (filled vs outline state)
- Login/register switch in one auth modal
- Role-specific redirect after auth

---

## 16. Security and Validation

### Authentication Security
- Passwords stored as bcrypt hashes
- JWT used for session representation
- Protected routes verify token before operations

### Input Validation
- Required field checks in both frontend and backend
- Role/type checks in auth endpoints
- Password minimum-length checks

### File Upload Safety (Current Scope)
- Controlled extensions for resume/profile files
- Static upload folder serving through configured route

### Additional Recommended Security Enhancements
- API rate limiting for auth routes
- CORS whitelist for production domains
- Centralized error handling with safe response messages

---

## 17. Testing Strategy and Test Cases

### 17.1 Testing Levels
- Functional testing
- Integration testing
- Validation testing
- Build/runtime testing

### 17.2 Sample Functional Test Cases
1. Register candidate with valid credentials -> success
2. Register with existing email -> already_exists
3. Login with wrong password -> invalid_credentials
4. Employer creates job -> job visible in listing
5. Candidate bookmarks job -> visual state changes and persists
6. Candidate applies to job -> appears in employer applicant list
7. Employer schedules interview -> candidate status reflects interview schedule

### 17.3 Build and Syntax Verification
- Frontend production build should complete successfully.
- Backend modified files should pass syntax checks.

### 17.4 Regression Coverage
After major migrations (OTP removal, resume score removal), core flows were revalidated to ensure no route or module dependency breakage.

---

## 18. Deployment and Local Setup
The project supports local setup in independent frontend and backend folders.

### Local Run Sequence
1. Start MongoDB
2. Install backend and frontend dependencies
3. Configure backend `.env`
4. Run backend server
5. Run frontend dev server
6. Optional seed execution for demo data

A complete contributor setup guide is maintained in `localsetup.md` at repository root.

---

## 19. Project Management and Timeline (Indicative)

### Phase 1: Requirement and Planning
- Requirement understanding
- Role and workflow finalization
- Initial route and model planning

### Phase 2: Backend Foundation
- Model definitions
- API route scaffolding
- Authentication and middleware

### Phase 3: Frontend Foundation
- Routing setup
- Redux slices and data flow
- Major screen components

### Phase 4: Workflow Integration
- Job posting and listing integration
- Candidate apply and employer review flow
- Interview scheduling flow

### Phase 5: Refinement and Cleanup
- Auth migration (OTP to password)
- Resume score feature removal
- Bookmark visual feedback enhancement
- Setup and project documentation

---

## 20. Limitations
- Enterprise admin panel is not included in current version.
- Detailed analytics dashboards are not implemented.
- Notification channels are currently limited.
- Some schema-level constraints can be made more flexible in future.

---

## 21. Future Enhancements
- Multi-tenant support for multiple organizations
- Advanced filtering with skills and salary intelligence
- Email/SMS/Push notification engine
- Resume parser and ranking module
- Admin audit logs and activity timeline
- Enhanced role permissions and policy layer
- Cloud deployment automation and CI/CD pipeline

---

## 22. Conclusion
The Job Portal Management System successfully demonstrates how a modern full-stack architecture can transform a fragmented recruitment process into a structured, efficient, and secure digital workflow.

The platform supports both candidate and employer journeys through role-aware modules, protected APIs, persistent data design, and practical UX flows. Core hiring operations including job posting, application tracking, bookmarks, and interview scheduling are integrated and functional.

From a software engineering perspective, the project illustrates:
- requirement-driven design
- modular backend implementation
- scalable frontend state and routing
- migration-friendly code evolution
- real-world feature lifecycle management

Overall, the project meets its primary objectives and provides a strong base for future extension toward enterprise-grade recruitment systems.

---

## 23. Bibliography
1. React Documentation: https://react.dev/
2. Redux Toolkit Documentation: https://redux-toolkit.js.org/
3. Node.js Documentation: https://nodejs.org/
4. Express.js Documentation: https://expressjs.com/
5. MongoDB Documentation: https://www.mongodb.com/docs/
6. Mongoose Documentation: https://mongoosejs.com/docs/
7. JWT Reference: https://jwt.io/
8. OWASP Web Security Guidelines: https://owasp.org/

---

## 24. Appendix

### Appendix A: Sample `.env` (Development)
```env
JWT_SECRET=replace_with_long_random_secret
BCRYPT_SALT_ROUNDS=10
SEED_USER_PASSWORD=Welcome@123
```

### Appendix B: Seed Accounts (Example)
Candidates:
- aarav.sharma.hr@gmail.com
- meera.nair.data@gmail.com
- ravi.verma.ops@gmail.com
- kavya.iyer.design@gmail.com

Employers:
- hr.techmahima@gmail.com
- talent.nayidisha@gmail.com
- careers.utsavlabs@gmail.com

### Appendix C: Suggested Viva Questions
1. Why was JWT chosen for session handling?
2. Why did the project migrate from OTP auth to password auth?
3. How does role-based middleware work in this project?
4. How are bookmarks persisted and reflected visually?
5. Which module would you scale first for production and why?
