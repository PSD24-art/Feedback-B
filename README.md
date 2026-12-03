# Feedback-B | Academic Feedback Management System

A scalable backend service for an AI-powered Academic Feedback Management System, built with Node.js, Express.js, and MongoDB. Provides secure role-based APIs, academic feedback management, faculty performance analytics, AI-generated insights, and downloadable Excel reports.

## 1. Product Identity

| Property         | Details                             |
| ---------------- | ----------------------------------- |
| Project          | Academic Feedback Management System |
| Repository       | Feedback-B                          |
| Application Type | Backend REST API                    |
| Runtime          | Node.js                             |
| Framework        | Express.js                          |
| Database         | MongoDB                             |
| Authentication   | Passport.js                         |
| AI Integration   | OpenRouter (GPT-3.5 Turbo)          |
| Status           | Deployed                            |

## 2. Product Overview

Feedback-B is the backend service powering the Academic Feedback Management System.

It provides centralized REST APIs for managing academic feedback workflows, faculty information, subjects, institutional data, and performance analytics.

The backend supports three application roles: Students, Faculty, and Administrators, with a separate Super Admin workflow for institution-level management.

It also incorporates MongoDB aggregation pipelines for analytical processing and OpenRouter integration for generating AI-powered faculty performance summaries.

### Key Objectives

- Centralize academic feedback management through RESTful APIs.
- Implement secure authentication and role-based authorization.
- Support anonymous student feedback submission.
- Calculate faculty-wise, parameter-wise, and overall performance metrics.
- Generate AI-powered analytical summaries.
- Provide downloadable Excel reports.
- Optimize analytical API performance through database-level processing.

## 3. Live Demo & Source Code

**Live Application:** https://feedback-f.onrender.com

**Source Code:**

- Frontend Repository: [Feedback-F](https://github.com/PSD24-art/Feedback-F)
- Backend Repository: [Feedback-B](https://github.com/PSD24-art/Feedback-F)

## 4. System Documentation & Diagrams

The backend repository includes database design documentation and entity relationship diagrams.

### Entity Relationship Diagram

The database design is documented using DBML.

- [View ERD Diagram](./docs/ERD.md)

The ERD describes the relationships between the application's core entities, including users, faculties, institutions, subjects, feedback, and feedback links.

## 5. Core Features

### Authentication & Authorization

- Secure authentication using Passport.js.
- Role-based authorization for faculty, administrators, and super administrators.
- Middleware-based access control for protected routes.
- Session-based authentication and management.

### Faculty Management

- Manage faculty records and associated academic information.
- Support faculty-specific dashboard workflows.
- Retrieve faculty performance analytics.
- Support administrative faculty management operations.

### Academic Subject Management

- Create and manage academic subjects.
- Associate subjects with faculty members and institutions.
- Support subject-based feedback workflows.

### Anonymous Feedback Management

- Generate feedback links for selected subjects and academic terms.
- Accept structured student feedback submissions.
- Prevent duplicate feedback submissions for the same faculty and subject.
- Store feedback responses for subsequent analytical processing.

### Faculty Performance Analytics

- Calculate faculty-wise performance metrics.
- Generate parameter-wise feedback ratings.
- Calculate overall performance indicators.
- Process subject-specific feedback analytics.
- Provide structured analytical data for frontend dashboards.

### AI-Powered Feedback Analysis

- Integrated OpenRouter API with GPT-3.5 Turbo.
- Generate AI-powered summaries using faculty performance analytics.
- Provide administrators with summarized insights into faculty strengths and improvement areas.
- Transform structured evaluation metrics into more accessible analytical summaries.

### Excel Report Generation

- Generate downloadable Excel reports using ExcelJS.
- Transform collected academic feedback data into structured spreadsheet reports.
- Support offline analysis, record keeping, and sharing of feedback data.

## 6. How It Works

The application follows a hierarchical academic feedback workflow, starting with institution registration and ending with faculty performance analysis.

### Complete Application Workflow

#### 1. Institution Registration (Super Admin)

- An institution registers with the platform through the Super Admin workflow.
- The Super Admin reviews and manages institution registration requests.
- Upon approval, the institution receives administrative access to the platform.

#### 2. Faculty Account Creation (Admin)

- The institution administrator logs into the admin dashboard.
- Creates faculty accounts by providing the required faculty information.
- The system provisions faculty login credentials.
- Faculty members receive an email containing their registered email address and temporary password.

#### 3. Faculty Account Setup

- Faculty members log in using their temporary credentials.
- They can change their temporary password and manage their account.
- Faculty members access their dedicated dashboard.

#### 4. Subject & Feedback Form Management

- Faculty members select an existing subject or add a new subject if it is unavailable.
- Create feedback forms by selecting the relevant subject and academic term.
- Configure the feedback collection workflow using the available evaluation parameters.

#### 5. Feedback Link Generation & Distribution

- The faculty member generates a unique feedback link for the selected subject and academic term.
- The generated link is shared with students.
- Students access the feedback form through the shared link without requiring access to faculty dashboards.

#### 6. Anonymous Student Feedback Submission

- Students submit their feedback through the generated form.
- The backend validates submissions and prevents duplicate feedback for the same faculty and subject.
- Feedback responses are stored in MongoDB without exposing student identities to faculty.

#### 7. Automated Analytics Processing

- Newly submitted feedback becomes available for analytical processing.
- MongoDB aggregation pipelines calculate faculty-wise, parameter-wise, and overall performance metrics.
- The processed analytics are made available through the respective dashboards.

#### 8. Dashboard Updates & AI-Powered Insights

- Faculty dashboards reflect the available feedback analytics.
- Administrators can access faculty-wise and institutional performance insights.
- AI-powered summaries generated through OpenRouter and GPT-3.5 Turbo help administrators understand performance trends.
- Feedback reports can also be exported into Excel format for further analysis.

### End-to-End Workflow

```text
             SUPER ADMIN
                  |
          Institution Registration
                  |
          Institution Approval
                  |
           ADMIN ACCESS
                  |
             INSTITUTION
                  |
          Admin Creates Faculty
                  |
       Email with Temporary Password
                  |
               FACULTY
                  |
          Changes Password
                  |
        Adds / Selects Subject
                  |
         Creates Feedback Form
                  |
        Generates Feedback Link
                  |
          Shares Link with
                  |
               STUDENTS
                  |
        Submits Anonymous Feedback
                  |
          Backend Validation
                  |
           MongoDB Storage
                  |
       Aggregation Pipelines
                  |
        Performance Analytics
                  |
          -----------------
          |               |
      FACULTY          ADMIN
      DASHBOARD        DASHBOARD
                          |
                   AI-Powered Summary
                          |
                    Excel Reports
```

### Workflow Summary

| User Role         | Primary Responsibility                                                            |
| ----------------- | --------------------------------------------------------------------------------- |
| Super Admin       | Institution registration and administrative access provisioning                   |
| Institution Admin | Faculty account creation and institutional management                             |
| Faculty           | Password setup, subject management, feedback form creation, and link distribution |
| Student           | Anonymous academic feedback submission                                            |
| System            | Feedback validation, analytics processing, AI summaries, and report generation    |

## 7. System Architecture

The backend follows a modular MVC-style architecture, separating routing, business logic, database models, middleware, and reusable analytical utilities.

### Backend Project Structure

```text
Feedback-B/
│
├── .github/
│   └── workflows/
│       └── node.js.yml
│
├── app.js
│
├── controller/
│   ├── adminController.js
│   ├── dashboardController.js
│   ├── facultyController.js
│   ├── photoUpload.js
│   ├── studentController.js
│   └── superAdminController.js
│
├── docs/
│   ├── ERD.dbml
│   └── ERD.md
│
├── middleware/
│   └── middleware.js
│
├── models/
│   ├── faculty.js
│   ├── feedback.js
│   ├── feedbackLink.js
│   ├── institute.js
│   ├── instituteRequests.js
│   ├── otp.js
│   ├── subject.js
│   ├── token.js
│   └── user.js
│
├── routes/
│   ├── adminRouter.js
│   ├── dashboard.js
│   ├── facultyRouter.js
│   ├── login.js
│   ├── profilePhotoRouter.js
│   ├── studentRouter.js
│   └── superAdminRouter.js
│
├── test/
│   └── feedbackCalculator.test.js
│
├── utils/
│   ├── analyzeRatings.js
│   ├── criteriaWiseBarChart.js
│   ├── extractjson.js
│   ├── generateReport.js
│   ├── getAggregatedSubjectRatings.js
│   ├── getFacultyAiSummary.js
│   └── percentageForPie.js
│
├── package.json
└── .gitignore
```

### Directory Responsibilities

| Directory            | Responsibility                                            |
| -------------------- | --------------------------------------------------------- |
| `controller/`        | Handles application business logic and request processing |
| `routes/`            | Defines API endpoints and maps requests to controllers    |
| `models/`            | MongoDB schemas and data models                           |
| `middleware/`        | Authentication, authorization, and request processing     |
| `utils/`             | Reusable analytics, AI, and report-generation utilities   |
| `docs/`              | Database design and ERD documentation                     |
| `test/`              | Automated tests                                           |
| `.github/workflows/` | GitHub Actions workflow configuration                     |

### Important Backend Components

| File                             | Responsibility                             |
| -------------------------------- | ------------------------------------------ |
| `adminController.js`             | Administrator-related operations           |
| `facultyController.js`           | Faculty-related operations                 |
| `studentController.js`           | Student feedback workflows                 |
| `superAdminController.js`        | Super administrator operations             |
| `dashboardController.js`         | Dashboard data and analytics               |
| `middleware.js`                  | Request authentication and authorization   |
| `analyzeRatings.js`              | Feedback rating analysis                   |
| `criteriaWiseBarChart.js`        | Parameter-wise analytical data             |
| `getAggregatedSubjectRatings.js` | Aggregated subject rating calculations     |
| `getFacultyAiSummary.js`         | AI-generated faculty summaries             |
| `generateReport.js`              | Feedback report generation                 |
| `percentageForPie.js`            | Percentage calculations for pie chart data |
| `extractjson.js`                 | JSON extraction utility                    |

## 8. Technology Stack

### Backend

| Technology  | Purpose                                    |
| ----------- | ------------------------------------------ |
| Node.js     | JavaScript runtime                         |
| Express.js  | Backend framework and REST API development |
| MongoDB     | NoSQL database                             |
| Mongoose    | MongoDB object modeling                    |
| Passport.js | Authentication                             |
| JavaScript  | Backend application logic                  |

### AI Integration

| Technology     | Purpose                       |
| -------------- | ----------------------------- |
| OpenRouter API | AI model integration          |
| GPT-3.5 Turbo  | AI-powered feedback summaries |

### Reporting & Testing

| Technology        | Purpose                         |
| ----------------- | ------------------------------- |
| ExcelJS           | Excel report generation         |
| Automated Testing | Feedback calculation validation |

## 9. Engineering Decisions & Optimizations

### MongoDB Aggregation Pipeline Optimization

One of the major backend optimizations involved replacing iterative JavaScript-based analytics processing with MongoDB aggregation pipelines.

**Previous Approach:**

- Retrieved feedback records from MongoDB.
- Processed records through iterative JavaScript operations.
- Calculated faculty-wise and parameter-wise metrics at the application level.
- Transferred more raw data to the backend application for processing.

**Optimized Approach:**

- Shifted analytical processing closer to the database.
- Used MongoDB aggregation pipelines to calculate average ratings.
- Reduced unnecessary data transfer between MongoDB and the application.
- Returned structured analytical results to dashboard APIs.

**Reported Result:**

Approximately 45% improvement in dashboard API response time following the optimization.

### Faculty Performance Analytics

Developed reusable analytical utilities to calculate and structure feedback data.

The analytics implementation covers:

- Faculty-wise performance calculations.
- Parameter-wise rating analysis.
- Subject-level rating aggregation.
- Percentage calculations for visualization.
- Structured analytical responses for dashboard components.

### AI-Powered Feedback Summarization

Integrated OpenRouter with GPT-3.5 Turbo to generate summaries based on faculty performance analytics.

The analytical results are used as input to the AI summarization workflow, helping administrators understand faculty performance trends without manually reviewing every feedback response.

### Role-Based Access Control

Implemented authentication and authorization middleware to restrict access to application resources based on user roles.

This separates student, faculty, administrator, and super administrator workflows.

### Excel Report Generation

Implemented report-generation functionality using ExcelJS to transform academic feedback records into downloadable Excel spreadsheets.

This allows feedback data to be reviewed and analyzed outside the application.

## 10. API Documentation

The backend exposes RESTful APIs organized into separate route modules.

### API Modules

| Route Module            | Responsibility                    |
| ----------------------- | --------------------------------- |
| `login.js`              | Authentication and account access |
| `adminRouter.js`        | Administrator operations          |
| `facultyRouter.js`      | Faculty operations                |
| `studentRouter.js`      | Student feedback operations       |
| `superAdminRouter.js`   | Super administrator operations    |
| `dashboard.js`          | Dashboard and analytics data      |
| `profilePhotoRouter.js` | Profile photo operations          |

### API Responsibilities

The API layer supports the following application workflows:

- User authentication and session management.
- Faculty and subject management.
- Feedback link generation.
- Anonymous feedback submission.
- Faculty performance analytics.
- AI-generated feedback summaries.
- Excel report generation.
- Administrative and institutional management.

For exact endpoint paths, HTTP methods, request payloads, and response examples, refer to the route and controller implementations.

## 11. Getting Started

### Prerequisites

- Node.js
- npm
- MongoDB instance
- OpenRouter API key

### Clone Repository

```bash
git clone <BACKEND_REPOSITORY_URL>
```

Navigate to the project directory:

```bash
cd Feedback-B
```

### Install Dependencies

```bash
npm install
```

### Environment Configuration

Create a `.env` file in the project root.

Configure the environment variables required by the backend.

Typical configuration includes:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
OPENROUTER_API_KEY=your_openrouter_api_key
```

**Note:** Use the exact environment variable names referenced in your implementation. Additional configuration may be required for Passport.js, sessions, email, or file uploads.

Never commit your actual `.env` file or production credentials.

### Run Development Server

Use the development or start command defined in `package.json`.

For example, if the corresponding scripts exist:

```bash
npm run dev
```

or

```bash
npm start
```

The backend will run on the configured port.

## 12. Deployment & Infrastructure

The application is deployed on Render.

| Component        | Technology / Platform |
| ---------------- | --------------------- |
| Backend Hosting  | Render                |
| Frontend Hosting | Render                |
| Database         | MongoDB               |
| AI Integration   | OpenRouter            |

**Live Application:** https://feedback-f.onrender.com

## 13. Limitations & Roadmap

Potential future enhancements include:

- Advanced historical faculty performance comparisons.
- PDF report generation.
- More comprehensive automated API integration tests.
- Enhanced analytics filtering.
- Automated email notifications.
- Improved monitoring and logging.
- Further optimization of high-volume analytical queries.

## 14. Demo Credentials

Use the following credentials to explore the deployed application.

### Faculty Account

| Field    | Credentials    |
| -------- | -------------- |
| Username | `kkmohod@tiet` |
| Password | `kkmohod`      |

### Administrator Account

| Field    | Credentials    |
| -------- | -------------- |
| Username | `pratham@tiet` |
| Password | `psd`          |

**Live Application:** https://feedback-f.onrender.com

> These credentials are provided for demonstration and evaluation purposes only. They should belong to dedicated demo accounts without access to sensitive institutional or student information.
