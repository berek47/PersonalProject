# BT Learn - Complete Guide for Beginners

## A Step-by-Step Journey Through Building a Learning Management System

**Written for absolute beginners - no prior programming knowledge required**

---

# TABLE OF CONTENTS

1. [Introduction - What Are We Building?](#part-1-introduction)
2. [Understanding Web Development Basics](#part-2-web-development-basics)
3. [The Technologies We Use (And Why)](#part-3-technologies)
4. [Project Structure - How Files Are Organized](#part-4-project-structure)
5. [The Database - Where Data Lives](#part-5-database)
6. [The Backend Server - The Brain](#part-6-backend)
7. [The Frontend - What Users See](#part-7-frontend)
8. [Authentication - Keeping Users Safe](#part-8-authentication)
9. [Features Deep Dive](#part-9-features)
10. [How Everything Connects](#part-10-connections)
11. [Running the Project](#part-11-running)

---

# PART 1: INTRODUCTION

## What Is This Project?

Imagine you want to create a website like Udemy or Coursera - a place where:
- **Teachers** can create and sell courses
- **Students** can buy courses, watch lessons, and earn certificates
- **Administrators** can manage the entire platform

That's exactly what **BT Learn** is - a complete Learning Management System (LMS).

## What Can Users Do?

### As a Student:
- Create an account and sign in
- Browse all available courses
- Filter courses by category, difficulty, or price
- Purchase courses using a credit card (via Stripe)
- Watch video lessons
- Track their learning progress
- Leave reviews and ratings
- Earn certificates when they complete a course

### As an Instructor:
- Apply to become an instructor
- Create new courses with lessons
- Set prices and add video content
- View analytics (how many students, revenue, ratings)
- Manage their courses (publish, archive, edit)

### As an Administrator:
- Approve or reject instructor applications
- Manage all users on the platform
- View platform-wide statistics
- Moderate content

## The Two Main Parts

This project is split into TWO separate applications that work together:

```
learning-platform/
├── client/    <-- The FRONTEND (what users see in their browser)
└── server/    <-- The BACKEND (the "brain" that processes everything)
```

Think of it like a restaurant:
- **Frontend (Client)** = The dining area where customers sit, see the menu, and place orders
- **Backend (Server)** = The kitchen where chefs prepare the food and manage inventory

---

# PART 2: WEB DEVELOPMENT BASICS

Before we dive into the code, let's understand some fundamental concepts.

## What Happens When You Visit a Website?

1. You type `www.example.com` in your browser
2. Your browser sends a **request** to a server computer
3. The server processes your request
4. The server sends back a **response** (usually HTML, CSS, JavaScript)
5. Your browser displays the webpage

```
[Your Computer] --request--> [Server] --response--> [Your Browser shows the page]
```

## The Three Languages of the Web

### 1. HTML (HyperText Markup Language)
This defines the **structure** of a webpage - like the skeleton of a body.

```html
<h1>Welcome to BT Learn</h1>
<p>Learn anything, anywhere.</p>
<button>Get Started</button>
```

### 2. CSS (Cascading Style Sheets)
This defines the **appearance** - colors, fonts, spacing, layout.

```css
h1 {
  color: blue;
  font-size: 32px;
}
```

### 3. JavaScript
This adds **interactivity** - what happens when you click buttons, submit forms, etc.

```javascript
button.onclick = function() {
  alert("You clicked the button!");
}
```

## What is a Framework?

Writing everything from scratch takes forever. A **framework** is pre-written code that gives you a head start. It's like using a cake mix instead of measuring every ingredient yourself.

## What is an API?

API stands for **Application Programming Interface**. It's how the frontend talks to the backend.

Example: When you click "Enroll in Course", the frontend sends a message to the backend saying "Hey, enroll this user in this course!" The backend does the work and responds with "Done!" or "Error: Already enrolled."

---

# PART 3: THE TECHNOLOGIES WE USE

Let's understand every technology in this project.

## Frontend Technologies

### 1. React
**What it is:** A JavaScript library for building user interfaces
**Why we use it:** Instead of manually updating the webpage, React automatically updates what you see when data changes
**Analogy:** Like having a smart whiteboard that erases and rewrites itself when information changes

### 2. Next.js (version 15)
**What it is:** A framework built on top of React
**Why we use it:**
- Handles routing (different pages like /courses, /profile)
- Can run code on the server before sending to browser (faster loading)
- Built-in optimizations for images, fonts, etc.
**Analogy:** React is the engine, Next.js is the complete car with steering wheel, seats, and GPS

### 3. TypeScript
**What it is:** JavaScript with "types" - you define what kind of data variables can hold
**Why we use it:** Catches errors before running the code
**Example:**
```typescript
// JavaScript - no safety
let userName = "John";
userName = 123; // No error, but this could cause bugs!

// TypeScript - safe
let userName: string = "John";
userName = 123; // ERROR! TypeScript won't allow this
```

### 4. Tailwind CSS
**What it is:** A CSS framework with pre-made utility classes
**Why we use it:** Write styles directly in HTML without switching to CSS files
**Example:**
```html
<!-- Without Tailwind -->
<button class="my-button">Click</button>
<style>
  .my-button { background: blue; padding: 8px 16px; border-radius: 4px; }
</style>

<!-- With Tailwind -->
<button class="bg-blue-500 px-4 py-2 rounded">Click</button>
```

### 5. shadcn/ui
**What it is:** Pre-built, beautiful UI components (buttons, cards, forms, etc.)
**Why we use it:** Don't need to design everything from scratch
**Components we use:** Button, Card, Input, Form, Dialog, Table, Badge, Avatar, etc.

### 6. React Hook Form
**What it is:** A library for handling forms
**Why we use it:** Forms are complex (validation, errors, submission) - this makes it easy

### 7. Zod
**What it is:** A validation library
**Why we use it:** Ensures data is correct before sending to server
**Example:**
```typescript
const emailSchema = z.string().email(); // Must be valid email
emailSchema.parse("test@example.com"); // OK!
emailSchema.parse("not-an-email"); // ERROR!
```

### 8. Framer Motion
**What it is:** Animation library for React
**Why we use it:** Smooth animations when elements appear, disappear, or move

### 9. Lucide React
**What it is:** Icon library
**Why we use it:** Beautiful icons for buttons, navigation, etc.

## Backend Technologies

### 1. Node.js
**What it is:** JavaScript that runs on a server (not in browser)
**Why we use it:** Use one language (JavaScript) for both frontend and backend

### 2. Express.js
**What it is:** A minimal web framework for Node.js
**Why we use it:** Makes it easy to create API endpoints
**Example:**
```javascript
app.get('/api/courses', (req, res) => {
  // Return list of courses
  res.json({ courses: [...] });
});
```

### 3. Prisma
**What it is:** An ORM (Object-Relational Mapper) for databases
**Why we use it:** Write database queries using JavaScript instead of SQL
**Example:**
```javascript
// Without Prisma (raw SQL)
SELECT * FROM users WHERE email = 'test@example.com'

// With Prisma (JavaScript)
prisma.user.findUnique({ where: { email: 'test@example.com' } })
```

### 4. PostgreSQL
**What it is:** A powerful, open-source database
**Why we use it:** Reliable, handles complex data relationships well

### 5. JWT (JSON Web Tokens)
**What it is:** A way to verify user identity
**Why we use it:** After login, server gives user a "token" - like a VIP pass that proves who they are

## External Services

### 1. Stripe
**What it is:** Payment processing service
**Why we use it:** Securely handle credit card payments without storing card numbers ourselves

### 2. Resend
**What it is:** Email sending service
**Why we use it:** Send verification emails, password reset emails, etc.

### 3. Supabase
**What it is:** Hosted PostgreSQL database
**Why we use it:** Don't need to manage our own database server

### 4. Better Auth
**What it is:** Authentication library for Next.js
**Why we use it:** Handles sign-up, sign-in, sessions, OAuth (Google/GitHub login)

---

# PART 4: PROJECT STRUCTURE

Let's explore how the files are organized.

## The Root Folder

```
learning-platform/
├── client/              # Frontend application
├── server/              # Backend application
├── docker-compose.yml   # Container configuration
├── README.md           # Project documentation
└── DEPLOYMENT.md       # How to deploy
```

## Client (Frontend) Structure

```
client/
├── src/                    # All source code
│   ├── app/               # Pages and routing
│   ├── components/        # Reusable UI pieces
│   ├── actions/           # Server-side functions
│   ├── lib/               # Utilities and helpers
│   └── assets/            # Images, fonts
├── prisma/                # Database schema (shared)
├── tests/                 # Automated tests
├── public/                # Static files
├── package.json          # Dependencies list
├── next.config.ts        # Next.js settings
├── tailwind.config.ts    # Tailwind settings
└── tsconfig.json         # TypeScript settings
```

### The `app/` Folder (Pages)

Next.js uses "file-based routing" - each folder becomes a URL path:

```
app/
├── page.tsx                           # / (homepage)
├── layout.tsx                         # Wraps all pages
├── (auth)/                            # Auth pages group
│   ├── sign-in/page.tsx              # /sign-in
│   ├── sign-up/page.tsx              # /sign-up
│   ├── forgot-password/page.tsx      # /forgot-password
│   └── reset-password/page.tsx       # /reset-password
├── (main)/                            # Main app pages group
│   ├── courses/page.tsx              # /courses
│   ├── courses/[slug]/page.tsx       # /courses/javascript-basics (dynamic)
│   ├── my-courses/page.tsx           # /my-courses
│   ├── dashboard/page.tsx            # /dashboard
│   ├── profile/page.tsx              # /profile
│   └── learn/[courseSlug]/[lessonSlug]/page.tsx  # /learn/js-basics/lesson-1
├── instructor/                        # Instructor pages
│   ├── page.tsx                      # /instructor
│   ├── courses/page.tsx              # /instructor/courses
│   └── analytics/page.tsx            # /instructor/analytics
├── admin/                             # Admin pages
│   ├── page.tsx                      # /admin
│   ├── users/page.tsx                # /admin/users
│   └── applications/page.tsx         # /admin/applications
└── api/                               # API routes
    ├── auth/[...all]/route.ts        # Authentication endpoints
    └── webhooks/stripe/route.ts      # Stripe webhook
```

### The `components/` Folder

```
components/
├── ui/                    # Basic UI components (from shadcn/ui)
│   ├── button.tsx        # <Button> component
│   ├── card.tsx          # <Card> component
│   ├── input.tsx         # <Input> component
│   ├── form.tsx          # Form components
│   ├── dialog.tsx        # Modal dialogs
│   ├── table.tsx         # Data tables
│   └── ...               # Many more
├── courses/              # Course-specific components
│   ├── course-card.tsx   # Card showing course preview
│   └── course-filters.tsx # Filter/search controls
├── icons/                # Custom icons
│   ├── GoogleIcon.tsx
│   └── GitHubIcon.tsx
├── user-dropdown.tsx     # User menu in navbar
├── user-avatar.tsx       # User profile picture
├── loading-button.tsx    # Button with loading state
└── password-input.tsx    # Password field with show/hide
```

### The `actions/` Folder (Server Actions)

These are functions that run on the server but can be called from the client:

```
actions/
├── courses.ts      # getCourses, createCourse, updateCourse, etc.
├── lessons.ts      # getLesson, createLesson, markComplete, etc.
├── enrollments.ts  # enroll, unenroll, getEnrollment, etc.
├── reviews.ts      # createReview, updateReview, deleteReview
├── payments.ts     # createCheckoutSession
├── users.ts        # updateProfile, getProfile
├── categories.ts   # getCategories, createCategory
├── admin.ts        # admin-only operations
└── instructor.ts   # instructor-specific operations
```

### The `lib/` Folder (Utilities)

```
lib/
├── auth.ts           # Authentication configuration
├── auth-client.ts    # Client-side auth utilities
├── auth-helpers.ts   # Helper functions (requireAdmin, etc.)
├── api-client.ts     # API request functions
├── prisma.ts         # Database connection
├── stripe.ts         # Stripe configuration
├── email.ts          # Email templates
├── validation.ts     # Zod schemas for validation
├── logger.ts         # Logging utilities
├── utils.ts          # General helpers
├── slugify.ts        # URL slug generation
├── pagination.ts     # Pagination helpers
└── rate-limit.ts     # Rate limiting
```

## Server (Backend) Structure

```
server/
├── src/
│   ├── index.ts              # Entry point - starts the server
│   ├── app.ts                # Express app configuration
│   ├── config/               # Configuration
│   │   └── index.ts          # Environment variables
│   ├── domain/               # Business logic definitions
│   │   ├── entities/         # Data types
│   │   └── repositories/     # Interface definitions
│   ├── infrastructure/       # Implementation details
│   │   ├── database/         # Prisma setup
│   │   └── services/         # External services
│   ├── presentation/         # HTTP layer
│   │   ├── controllers/      # Request handlers
│   │   ├── routes/           # URL definitions
│   │   └── middleware/       # Request processing
│   └── shared/               # Shared utilities
│       ├── errors/           # Error classes
│       └── utils/            # Helper functions
├── prisma/
│   └── schema.prisma         # Database schema
├── package.json              # Dependencies
└── tsconfig.json            # TypeScript config
```

This structure follows **Clean Architecture** - a way of organizing code that separates concerns:

```
┌─────────────────────────────────────────┐
│           PRESENTATION LAYER            │  ← HTTP requests/responses
│    (controllers, routes, middleware)    │
├─────────────────────────────────────────┤
│              DOMAIN LAYER               │  ← Business rules
│      (entities, repository interfaces)  │
├─────────────────────────────────────────┤
│          INFRASTRUCTURE LAYER           │  ← Technical details
│   (database, external services, etc.)   │
└─────────────────────────────────────────┘
```

### Design Decision: Why This Structure?

**What we chose:** Clean Architecture with separation of layers

**Alternatives we could have used:**
1. **Simple MVC (Model-View-Controller)** - Easier to start, but gets messy as app grows
2. **Monolithic single folder** - All files in one place, nightmare to maintain
3. **Feature-based folders** - Group by feature (courses/, users/), good alternative

**Why we chose Clean Architecture:**
- Easy to test each layer independently
- Can swap database (Prisma to another) without changing business logic
- Clear boundaries make it easier for teams to work together
- Industry standard for scalable applications

**What could be better:**
- For a small project, this is **over-engineered** - a simpler structure would work
- Could have used **feature-based folders** which some teams find more intuitive
- The learning curve is steeper for beginners

---

# PART 5: THE DATABASE - WHERE DATA LIVES

## What is a Database?

A database is like a giant organized filing cabinet. Instead of paper files, it stores data in **tables** (like spreadsheets).

## Why PostgreSQL?

**What we chose:** PostgreSQL (via Supabase)

**Alternatives:**
| Database | Pros | Cons |
|----------|------|------|
| **PostgreSQL** (our choice) | Powerful, handles relationships well, free, industry standard | More complex to set up |
| **MySQL** | Popular, easy to use | Less features than PostgreSQL |
| **MongoDB** | Flexible, no fixed schema | Bad for relational data (like ours) |
| **SQLite** | Zero setup, file-based | Not suitable for production with multiple users |

**Why PostgreSQL was the right choice:**
- Our data has many **relationships** (users have courses, courses have lessons, etc.)
- PostgreSQL handles complex queries efficiently
- Supabase gives us a free hosted PostgreSQL database
- Industry standard - knowledge transfers to other jobs

**What could be better:**
- For simple prototyping, **SQLite** would be faster to start
- If we had unstructured data, **MongoDB** might be better
- Could have used **PlanetScale** (MySQL) which has a generous free tier

## Understanding the Schema

The database schema defines the structure of our data. Let's go through each table:

### User Table - Stores All Users

```prisma
model User {
  id            String    @id                    // Unique identifier
  name          String                           // Display name
  email         String    @unique                // Must be unique
  emailVerified Boolean   @default(false)        // Has email been verified?
  image         String?                          // Profile picture URL (optional)
  role          String    @default("STUDENT")    // ADMIN, INSTRUCTOR, or STUDENT
  banned        Boolean   @default(false)        // Is user banned?
  bannedAt      DateTime?                        // When were they banned?
  bannedReason  String?                          // Why were they banned?
  createdAt     DateTime  @default(now())        // When account was created
  updatedAt     DateTime  @updatedAt             // Auto-updates on changes
}
```

**Design Decisions:**

1. **Why `id` is a String, not a number?**
   - We use UUIDs (Universally Unique Identifiers) like `"clx1abc123..."`
   - **Alternative:** Auto-incrementing integers (1, 2, 3...)
   - **Why UUID:** Can generate IDs without database, better for distributed systems
   - **Trade-off:** Strings are larger, slightly slower to index

2. **Why `role` is a String, not a separate table?**
   - Simple approach: just store "ADMIN", "INSTRUCTOR", "STUDENT"
   - **Alternative:** Create a `Role` table and reference it
   - **Why String:** Only 3 roles, unlikely to change, simpler
   - **Better approach:** If roles had permissions, a separate table would be better

3. **Why store `bannedReason`?**
   - Transparency: users and admins can see why someone was banned
   - **Alternative:** Just store banned true/false
   - **Why this:** Better for customer support and appeals

### Session Table - Tracks Logged-In Users

```prisma
model Session {
  id        String   @id
  expiresAt DateTime              // When does this session expire?
  token     String   @unique      // The session token (like a key)
  ipAddress String?               // User's IP address
  userAgent String?               // User's browser info
  userId    String                // Which user owns this session
  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)
}
```

**Design Decision: Session-Based vs Token-Based Auth**

| Approach | How it works | Pros | Cons |
|----------|--------------|------|------|
| **Session-based** (our choice) | Store sessions in database | Can revoke sessions, more secure | Database lookup on every request |
| **JWT tokens only** | Token contains all info | No database lookup needed | Can't revoke tokens easily |
| **Hybrid** | Short-lived JWT + refresh tokens | Best of both worlds | More complex |

**Why we chose sessions:**
- Can instantly log out a user from all devices (security requirement)
- Can see all active sessions (useful for "logged in devices" feature)
- Better Auth library handles this for us

**What could be better:**
- For high-traffic apps, sessions add database load
- Could use **Redis** for session storage (faster than PostgreSQL)

### Course Table - The Core of Our Platform

```prisma
model Course {
  id           String   @id @default(cuid())
  title        String                              // "JavaScript for Beginners"
  slug         String   @unique                    // "javascript-for-beginners" (URL-friendly)
  description  String   @db.Text                   // Long description
  thumbnail    String?                             // Course image URL
  price        Decimal  @default(0) @db.Decimal(10, 2)  // Price with 2 decimals
  difficulty   String   @default("BEGINNER")       // BEGINNER, INTERMEDIATE, ADVANCED
  status       String   @default("DRAFT")          // DRAFT, PUBLISHED, ARCHIVED

  instructorId String                              // Who created this course
  instructor   User     @relation(...)

  categoryId   String?                             // Optional category
  category     Category? @relation(...)

  lessons      Lesson[]                            // All lessons in this course
  enrollments  Enrollment[]                        // All students enrolled
  reviews      Review[]                            // All reviews
  payments     Payment[]                           // All payments
}
```

**Design Decisions:**

1. **Why use `slug` instead of `id` in URLs?**
   - URL: `/courses/javascript-for-beginners` vs `/courses/clx1abc123xyz`
   - **Why slug:** Human-readable, better for SEO, users can guess URLs
   - **Trade-off:** Must ensure slugs are unique, handle updates

2. **Why `Decimal` for price instead of `Float`?**
   - `Float`: `19.99` might store as `19.989999999998`
   - `Decimal`: `19.99` stores exactly as `19.99`
   - **Why:** Money must be exact! Can't charge $19.989999

3. **Why is `categoryId` optional (nullable)?**
   - Courses can exist without a category
   - **Alternative:** Require a category, create "Uncategorized" category
   - **Why optional:** Flexibility, instructors might not know category initially

4. **Why `status` instead of `isPublished` boolean?**
   - Three states: DRAFT, PUBLISHED, ARCHIVED
   - **Alternative:** Two booleans: `isPublished`, `isArchived`
   - **Why enum:** Cleaner, can add more states later (PENDING_REVIEW, etc.)

### Lesson Table - Individual Learning Units

```prisma
model Lesson {
  id          String   @id @default(cuid())
  title       String                          // "Variables and Data Types"
  slug        String                          // "variables-and-data-types"
  content     String   @db.Text               // The lesson text/markdown
  videoUrl    String?                         // Optional video link
  duration    Int      @default(0)            // Duration in minutes
  order       Int                             // Position in course (1, 2, 3...)
  isPublished Boolean  @default(false)        // Is this lesson visible?

  courseId    String
  course      Course   @relation(...)

  @@unique([courseId, slug])                  // Slug unique within course
  @@unique([courseId, order])                 // Order unique within course
}
```

**Design Decisions:**

1. **Why store `order` as a number?**
   - Allows reordering lessons by changing numbers
   - **Alternative:** Linked list (each lesson points to next)
   - **Why number:** Simpler queries, easier to understand
   - **Trade-off:** Reordering requires updating multiple rows

2. **Why `@@unique([courseId, slug])`?**
   - Same slug can exist in different courses
   - `/courses/js-basics/lesson-1` and `/courses/python-basics/lesson-1` both work
   - **Alternative:** Global unique slugs
   - **Why compound unique:** More flexibility, shorter slugs

3. **Why `duration` is stored, not calculated?**
   - Video duration might not always be available
   - Instructor can manually set estimated reading time
   - **Alternative:** Calculate from video metadata
   - **Why stored:** Simpler, works for non-video content too

### Enrollment Table - Links Users to Courses

```prisma
model Enrollment {
  id              String    @id @default(cuid())
  enrolledAt      DateTime  @default(now())     // When they enrolled
  completedAt     DateTime?                     // When they finished (if ever)
  progressPercent Int       @default(0)         // 0-100%

  userId          String
  user            User      @relation(...)

  courseId        String
  course          Course    @relation(...)

  @@unique([userId, courseId])                  // One enrollment per user per course
}
```

**Design Decision: Why a Separate Enrollment Table?**

**Alternative 1:** Store enrolled course IDs in User table
```prisma
model User {
  enrolledCourseIds String[]  // ["course1", "course2"]
}
```
**Problem:** Can't store progress, completion date, or other enrollment-specific data

**Alternative 2:** Just use Payment table as enrollment proof
**Problem:** What about free courses? What about gifted courses?

**Why separate Enrollment table:**
- Can store progress and completion info
- Works for free and paid courses
- Can track enrollment history even if payment is refunded
- **This is the correct approach for relational databases**

### LessonProgress Table - Tracks Completed Lessons

```prisma
model LessonProgress {
  id          String    @id @default(cuid())
  isCompleted Boolean   @default(false)
  completedAt DateTime?

  userId      String
  lessonId    String

  @@unique([userId, lessonId])              // One progress record per user per lesson
}
```

**Why Track Per-Lesson Progress?**

We need this to:
1. Show checkmarks on completed lessons
2. Calculate overall course progress percentage
3. Resume where user left off

**Alternative:** Store completed lesson IDs in Enrollment
```prisma
model Enrollment {
  completedLessonIds String[]
}
```
**Problem:** Can't store completedAt timestamp, harder to query

### Review Table - Course Ratings and Comments

```prisma
model Review {
  id       String @id @default(cuid())
  rating   Int                           // 1-5 stars
  comment  String @db.Text               // Written review

  userId   String
  courseId String

  @@unique([userId, courseId])           // One review per user per course
}
```

**Design Decisions:**

1. **Why `@@unique([userId, courseId])`?**
   - Prevents users from leaving multiple reviews
   - **Alternative:** Allow multiple reviews (like updates)
   - **Why one review:** Cleaner UI, prevents spam, industry standard

2. **Why `rating` is Int, not Enum?**
   - Easy to calculate averages: `AVG(rating)`
   - **Alternative:** Enum of TERRIBLE, BAD, OK, GOOD, EXCELLENT
   - **Why Int:** Mathematical operations work naturally

### Payment Table - Transaction Records

```prisma
model Payment {
  id               String   @id @default(cuid())
  amount           Decimal  @db.Decimal(10, 2)   // Amount paid
  currency         String   @default("usd")      // USD, EUR, etc.
  status           String   @default("PENDING")  // PENDING, COMPLETED, FAILED, REFUNDED
  stripePaymentId  String?                       // Stripe's payment ID
  stripeSessionId  String?  @unique              // Stripe's checkout session ID

  userId           String
  courseId         String
}
```

**Design Decision: Why Store Payment Records?**

Stripe already stores everything. Why duplicate?

**Reasons:**
1. **Quick access:** Don't need Stripe API call to check if user paid
2. **Analytics:** Calculate revenue without Stripe API
3. **Refund tracking:** Know what to refund
4. **Audit trail:** Legal requirement in some countries

**What could be better:**
- Could store more payment details (card last 4 digits, etc.)
- Could create separate `Transaction` table for refunds
- Could implement payment webhooks more robustly

### InstructorApplication Table

```prisma
model InstructorApplication {
  id          String   @id @default(cuid())
  status      String   @default("PENDING")      // PENDING, APPROVED, REJECTED

  // Application details
  expertise   String   @db.Text                 // Areas of expertise
  experience  String   @db.Text                 // Work/teaching experience
  bio         String   @db.Text                 // About themselves
  courseTopic String   @db.Text                 // What they want to teach
  sampleVideo String?                           // Link to sample content
  linkedin    String?                           // LinkedIn profile
  website     String?                           // Portfolio

  // Review info
  reviewedAt  DateTime?
  reviewedBy  String?                           // Admin who reviewed
  reviewNotes String?  @db.Text                 // Admin's notes

  userId      String   @unique                  // One application per user
}
```

**Design Decision: Separate Table vs Adding Fields to User**

**Alternative:** Add these fields to User table
```prisma
model User {
  instructorApplicationStatus String?
  instructorExpertise String?
  // ... etc
}
```

**Why separate table:**
- Not all users apply to be instructors
- Keeps User table clean
- Can store application history (rejected → reapplied)
- Clear separation of concerns

## Database Relationships Visualized

```
┌──────────┐       ┌──────────┐       ┌──────────┐
│   User   │──────<│Enrollment│>──────│  Course  │
└──────────┘       └──────────┘       └──────────┘
     │                                      │
     │                                      │
     ▼                                      ▼
┌──────────┐                          ┌──────────┐
│ Session  │                          │  Lesson  │
└──────────┘                          └──────────┘
     │                                      │
     ▼                                      │
┌──────────┐       ┌──────────────┐        │
│ Account  │       │LessonProgress│<───────┘
└──────────┘       └──────────────┘
                          ▲
                          │
┌──────────┐              │
│   User   │──────────────┘
└──────────┘

Legend: ──< one-to-many >── many-to-one
```

## Indexes - Making Queries Fast

```prisma
@@index([userId])       // Fast lookup by user
@@index([courseId])     // Fast lookup by course
@@index([status])       // Fast filtering by status
@@index([slug])         // Fast lookup by slug
```

**What is an Index?**
Think of a book's index at the back. Without it, finding "JavaScript" means reading every page. With an index, you jump directly to page 42.

**Why These Indexes?**
- `userId`: "Get all enrollments for user X" - very common query
- `courseId`: "Get all lessons for course Y" - very common query
- `status`: "Get all PUBLISHED courses" - course listing page
- `slug`: "Get course by slug" - every course detail page

**Trade-off:** Indexes speed up reads but slow down writes (must update index too)

---

# PART 6: THE BACKEND SERVER - THE BRAIN

The backend is where all the "thinking" happens - processing requests, talking to the database, and enforcing rules.

## How the Server Starts

Let's trace what happens when you run `npm run dev` in the server folder:

### Step 1: Entry Point (`src/index.ts`)

```typescript
import { config } from './config';
import { createApp } from './app';
import { PrismaService } from './infrastructure/database/prisma.service';
import { logger } from './shared/utils/logger';

async function bootstrap() {
  try {
    // 1. Connect to database first
    await PrismaService.connect();

    // 2. Create the Express application
    const app = createApp();

    // 3. Start listening for requests
    const server = app.listen(config.port, () => {
      logger.info(`Server running on port ${config.port}`);
    });

    // 4. Handle shutdown gracefully
    process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
    process.on('SIGINT', () => gracefulShutdown('SIGINT'));

  } catch (error) {
    logger.error('Failed to start server');
    process.exit(1);
  }
}

bootstrap();
```

**What's happening:**
1. Connect to PostgreSQL database
2. Set up the Express app with all routes
3. Start listening on port 5000 (or configured port)
4. Set up handlers to close connections cleanly when server stops

**Design Decision: Graceful Shutdown**

**What it does:** When server receives shutdown signal (Ctrl+C), it:
1. Stops accepting new requests
2. Finishes processing current requests
3. Closes database connections
4. Then exits

**Why:** Prevents data corruption and dropped requests during deployments

**Alternative:** Just kill immediately with `process.exit()`
**Problem:** In-progress database writes might fail, users get errors

### Step 2: App Configuration (`src/app.ts`)

```typescript
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';

export function createApp() {
  const app = express();

  // Security middleware
  app.use(helmet());           // Adds security headers
  app.use(cors({               // Allow cross-origin requests
    origin: config.cors.origin,
    credentials: true,         // Allow cookies
  }));

  // Request parsing
  app.use(express.json());     // Parse JSON bodies
  app.use(cookieParser());     // Parse cookies

  // Rate limiting
  app.use(generalRateLimiter);

  // Health check
  app.get('/health', (req, res) => {
    res.json({ status: 'ok' });
  });

  // API routes
  app.use('/api', routes);

  // Error handling
  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
```

**Middleware Explained:**

Middleware are functions that run BEFORE your route handlers. Think of them as checkpoints.

```
Request → [Helmet] → [CORS] → [JSON Parser] → [Rate Limiter] → [Your Route] → Response
```

**Why Each Middleware:**

| Middleware | What it does | Why we need it |
|------------|--------------|----------------|
| `helmet()` | Adds security HTTP headers | Prevents common attacks |
| `cors()` | Allows requests from frontend domain | Frontend is on different port/domain |
| `express.json()` | Parses JSON request body | We send/receive JSON data |
| `cookieParser()` | Reads cookies from requests | Session tokens are in cookies |
| `rateLimiter` | Limits requests per IP | Prevents abuse/attacks |

**Design Decision: Middleware Order Matters!**

**This order is correct:**
```typescript
app.use(helmet());      // Security first
app.use(cors());        // CORS before routes
app.use(express.json()); // Parse body before handlers
app.use(routes);        // Routes
app.use(errorHandler);  // Errors last
```

**This would break:**
```typescript
app.use(routes);        // Routes first - JSON not parsed yet!
app.use(express.json()); // Too late, body already processed
```

### Step 3: Environment Configuration (`src/config/index.ts`)

```typescript
import { config as dotenvConfig } from 'dotenv';

dotenvConfig(); // Load .env file

export const config = {
  env: process.env.NODE_ENV || 'development',
  port: parseInt(process.env.PORT || '5000', 10),
  databaseUrl: process.env.DATABASE_URL!,
  jwt: {
    secret: process.env.JWT_SECRET!,
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  },
  cors: {
    origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
  },
};

// Validate required variables
const requiredEnvVars = ['DATABASE_URL', 'JWT_SECRET'];
for (const envVar of requiredEnvVars) {
  if (!process.env[envVar]) {
    throw new Error(`Missing required environment variable: ${envVar}`);
  }
}
```

**Why Environment Variables?**

**Problem:** Passwords and secrets in code:
```typescript
const dbPassword = "super_secret_password123"; // TERRIBLE! Anyone with code can see it
```

**Solution:** Store in `.env` file (not committed to git):
```
DATABASE_URL=postgresql://user:super_secret_password123@host/db
```

Then access via `process.env.DATABASE_URL`

**Design Decision: Fail Fast**

If required env vars are missing, server CRASHES immediately with a clear error.

**Alternative:** Use defaults or continue without them
**Problem:** Subtle bugs later - "why isn't authentication working?" vs clear "JWT_SECRET is missing"

## The Clean Architecture Layers

### Layer 1: Domain Layer (`src/domain/`)

This layer defines WHAT our application does, not HOW.

**Entities - Data Shapes:**

```typescript
// src/domain/entities/course.entity.ts

export type CourseStatus = 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';
export type CourseDifficulty = 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED';

export interface Course {
  id: string;
  title: string;
  slug: string;
  description: string;
  thumbnail?: string | null;
  price: number;
  status: CourseStatus;
  difficulty: CourseDifficulty;
  instructorId: string;
  categoryId?: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface CourseWithDetails extends Course {
  instructor: { id: string; name: string; image?: string | null };
  category?: { id: string; name: string; slug: string } | null;
  _count: { lessons: number; enrollments: number; reviews: number };
}
```

**Repository Interfaces - What Operations We Can Do:**

```typescript
// src/domain/repositories/course.repository.ts

export interface ICourseRepository {
  create(data: CreateCourseDTO): Promise<Course>;
  findById(id: string): Promise<CourseWithDetails | null>;
  findBySlug(slug: string): Promise<CourseWithDetails | null>;
  findAll(filters: CourseFilters): Promise<{ courses: CourseWithDetails[]; total: number }>;
  update(id: string, data: UpdateCourseDTO): Promise<Course>;
  delete(id: string): Promise<void>;
  findByInstructor(instructorId: string, page: number, limit: number): Promise<...>;
}
```

**Why Interfaces?**

An interface is a "contract" - it says what methods must exist, but not how they work.

**Analogy:** A restaurant menu says "we serve pizza" but doesn't say which oven we use.

**Benefit:** We can swap implementations without changing other code:
- Today: Prisma + PostgreSQL
- Tomorrow: Could switch to MongoDB without touching controllers

### Layer 2: Infrastructure Layer (`src/infrastructure/`)

This layer implements the HOW - the actual database queries.

**Repository Implementation:**

```typescript
// src/infrastructure/database/repositories/course.repository.impl.ts

import { PrismaClient } from '@prisma/client';
import { ICourseRepository } from '../../../domain/repositories/course.repository';

export class CourseRepositoryImpl implements ICourseRepository {
  constructor(private prisma: PrismaClient) {}

  async create(data: CreateCourseDTO): Promise<Course> {
    return this.prisma.course.create({
      data: {
        title: data.title,
        slug: data.slug || slugify(data.title),
        description: data.description,
        price: data.price || 0,
        status: 'DRAFT',
        instructorId: data.instructorId,
        categoryId: data.categoryId,
      },
    });
  }

  async findBySlug(slug: string): Promise<CourseWithDetails | null> {
    return this.prisma.course.findUnique({
      where: { slug },
      include: {
        instructor: { select: { id: true, name: true, image: true } },
        category: { select: { id: true, name: true, slug: true } },
        _count: { select: { lessons: true, enrollments: true, reviews: true } },
      },
    });
  }

  async findAll(filters: CourseFilters): Promise<{ courses: CourseWithDetails[]; total: number }> {
    const where: any = {};

    if (filters.status) where.status = filters.status;
    if (filters.categoryId) where.categoryId = filters.categoryId;
    if (filters.search) {
      where.OR = [
        { title: { contains: filters.search, mode: 'insensitive' } },
        { description: { contains: filters.search, mode: 'insensitive' } },
      ];
    }

    const [courses, total] = await Promise.all([
      this.prisma.course.findMany({
        where,
        skip: (filters.page - 1) * filters.limit,
        take: filters.limit,
        include: { ... },
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.course.count({ where }),
    ]);

    return { courses, total };
  }
}
```

**Design Decision: Repository Pattern**

**What we chose:** Repository pattern with interfaces

**Alternative 1:** Direct Prisma calls in controllers
```typescript
// In controller directly
const course = await prisma.course.findUnique({ where: { slug } });
```
**Problem:** Can't test controller without real database

**Alternative 2:** Service layer without interfaces
```typescript
class CourseService {
  async findBySlug(slug: string) {
    return prisma.course.findUnique({ where: { slug } });
  }
}
```
**Problem:** Still tightly coupled to Prisma

**Why Repository with Interface:**
- Can mock for testing
- Can swap database without changing business logic
- Clear separation of concerns

**What could be better:**
- For simple CRUD apps, this is overkill
- Could use a simpler service layer pattern
- Some teams prefer putting Prisma directly in Server Actions (Next.js style)

### Layer 3: Presentation Layer (`src/presentation/`)

This layer handles HTTP requests and responses.

**Routes - URL Definitions:**

```typescript
// src/presentation/routes/courses.routes.ts

import { Router } from 'express';
import { CoursesController } from '../controllers/courses.controller';
import { authenticate, authorize } from '../middleware/auth.middleware';

const router = Router();
const controller = new CoursesController(courseRepository);

// Public routes (anyone can access)
router.get('/', controller.getAllCourses);
router.get('/slug/:slug', controller.getCourseBySlug);

// Protected routes (must be logged in)
router.use(authenticate); // All routes below require auth

// Instructor/Admin only routes
router.get('/instructor/my-courses', authorize('INSTRUCTOR', 'ADMIN'), controller.getInstructorCourses);
router.post('/', authorize('INSTRUCTOR', 'ADMIN'), controller.createCourse);
router.patch('/:id', authorize('INSTRUCTOR', 'ADMIN'), controller.updateCourse);
router.delete('/:id', authorize('INSTRUCTOR', 'ADMIN'), controller.deleteCourse);

export default router;
```

**Route Design:**

| Method | Path | Who Can Access | What It Does |
|--------|------|----------------|--------------|
| GET | `/api/courses` | Everyone | List all published courses |
| GET | `/api/courses/slug/:slug` | Everyone | Get course details |
| GET | `/api/courses/instructor/my-courses` | Instructor/Admin | Get instructor's courses |
| POST | `/api/courses` | Instructor/Admin | Create new course |
| PATCH | `/api/courses/:id` | Instructor/Admin | Update course |
| DELETE | `/api/courses/:id` | Instructor/Admin | Delete course |

**Design Decision: RESTful Routes**

**What we chose:** REST (Representational State Transfer) conventions

**REST Principles:**
- `GET` = Read data (doesn't change anything)
- `POST` = Create new data
- `PATCH` = Update existing data (partial)
- `PUT` = Replace entire resource
- `DELETE` = Remove data

**Alternative:** GraphQL
```graphql
query { course(slug: "javascript") { title, lessons { title } } }
mutation { createCourse(title: "Python", ...) { id } }
```
**Pros:** Client requests exactly what it needs
**Cons:** More complex setup, steeper learning curve

**Why REST:**
- Industry standard, most developers know it
- Simpler to implement and debug
- Better tooling and documentation

**Controllers - Request Handlers:**

```typescript
// src/presentation/controllers/courses.controller.ts

export class CoursesController {
  constructor(private courseRepository: ICourseRepository) {}

  createCourse = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      // 1. Check authentication
      if (!req.user) {
        throw new UnauthorizedError('Authentication required');
      }

      // 2. Validate input
      const validatedData = createCourseSchema.parse(req.body);

      // 3. Create the course
      const course = await this.courseRepository.create({
        ...validatedData,
        instructorId: req.user.userId,
      });

      // 4. Send response
      res.status(201).json({
        success: true,
        message: 'Course created successfully',
        data: { course },
      });
    } catch (error) {
      next(error); // Pass to error handler
    }
  };

  updateCourse = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const validatedData = updateCourseSchema.parse(req.body);

      // Check if course exists
      const existingCourse = await this.courseRepository.findById(id);
      if (!existingCourse) {
        throw new NotFoundError('Course not found');
      }

      // Check authorization - only owner or admin can update
      if (existingCourse.instructorId !== req.user.userId && req.user.role !== 'ADMIN') {
        throw new ForbiddenError('You do not have permission to update this course');
      }

      const course = await this.courseRepository.update(id, validatedData);

      res.json({
        success: true,
        message: 'Course updated successfully',
        data: { course },
      });
    } catch (error) {
      next(error);
    }
  };
}
```

**Controller Pattern:**

```
Request → Validate → Check Permissions → Do Business Logic → Send Response
```

**Design Decision: Authorization Check in Controller**

**What we did:** Check ownership in controller
```typescript
if (course.instructorId !== req.user.userId && req.user.role !== 'ADMIN') {
  throw new ForbiddenError(...);
}
```

**Alternative 1:** Middleware for ownership
```typescript
router.patch('/:id', authenticate, checkCourseOwnership, controller.updateCourse);
```

**Alternative 2:** In repository
```typescript
repository.update(id, data, { userId: req.user.userId }); // Repository checks ownership
```

**Why controller:** Simpler for now, permission logic visible in one place

**What could be better:**
- A dedicated authorization service would be cleaner
- Could use a library like CASL for complex permissions

**Middleware - Request Processing:**

```typescript
// src/presentation/middleware/auth.middleware.ts

const SESSION_COOKIE_NAME = 'better-auth.session_token';

export const authenticate = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    // 1. Get session token from cookies
    const sessionToken = req.cookies?.[SESSION_COOKIE_NAME];
    if (!sessionToken) {
      throw new UnauthorizedError('Authentication required');
    }

    // 2. Look up session in database
    const session = await prisma.session.findUnique({
      where: { token: sessionToken },
      include: { user: { select: { id: true, email: true, role: true, banned: true } } },
    });

    if (!session) {
      throw new UnauthorizedError('Invalid session');
    }

    // 3. Check if session expired
    if (new Date() > session.expiresAt) {
      throw new UnauthorizedError('Session expired');
    }

    // 4. Check if user is banned
    if (session.user.banned) {
      throw new UnauthorizedError('Your account has been banned');
    }

    // 5. Attach user to request for later use
    req.user = {
      userId: session.user.id,
      email: session.user.email,
      role: session.user.role,
    };

    next(); // Continue to route handler
  } catch (error) {
    next(error);
  }
};

export const authorize = (...allowedRoles: string[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
      throw new UnauthorizedError('Authentication required');
    }

    if (!allowedRoles.includes(req.user.role)) {
      throw new ForbiddenError('Insufficient permissions');
    }

    next();
  };
};
```

**Authentication Flow:**

```
Request with Cookie
        ↓
[authenticate middleware]
        ↓
Read session_token cookie
        ↓
Look up session in database
        ↓
Check: exists? expired? banned?
        ↓
Attach user info to request
        ↓
[authorize middleware] (if needed)
        ↓
Check: user role allowed?
        ↓
[Route Handler]
```

**Error Handling:**

```typescript
// src/shared/errors/app-error.ts

export class AppError extends Error {
  constructor(
    public statusCode: number,
    message: string,
    public isOperational = true
  ) {
    super(message);
  }
}

export class BadRequestError extends AppError {
  constructor(message = 'Bad request') {
    super(400, message);
  }
}

export class UnauthorizedError extends AppError {
  constructor(message = 'Unauthorized') {
    super(401, message);
  }
}

export class ForbiddenError extends AppError {
  constructor(message = 'Forbidden') {
    super(403, message);
  }
}

export class NotFoundError extends AppError {
  constructor(message = 'Not found') {
    super(404, message);
  }
}
```

```typescript
// src/presentation/middleware/error.middleware.ts

export const errorHandler = (err: Error, req: Request, res: Response, next: NextFunction) => {
  // Log the error
  logger.error({ error: err, path: req.path, method: req.method });

  // Handle known errors
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      success: false,
      error: err.message,
    });
  }

  // Handle Zod validation errors
  if (err instanceof ZodError) {
    return res.status(400).json({
      success: false,
      error: 'Validation failed',
      details: err.errors,
    });
  }

  // Unknown errors - don't expose details
  res.status(500).json({
    success: false,
    error: 'Internal server error',
  });
};
```

**Design Decision: Error Classes**

**What we chose:** Custom error classes with HTTP status codes

**Alternative:** Return error objects
```typescript
return { error: true, message: 'Not found', status: 404 };
```
**Problem:** Can't use try/catch, error handling scattered everywhere

**Why error classes:**
- Can `throw` from anywhere, caught in one place
- Automatic HTTP status codes
- Stack traces for debugging
- Clean separation of known vs unknown errors

---

# PART 7: THE FRONTEND - WHAT USERS SEE

The frontend is what users interact with - the pages, buttons, forms, and everything visual.

## How Next.js Works

### Server-Side vs Client-Side Rendering

**Old Way (Client-Side Rendering):**
1. Browser downloads empty HTML
2. Browser downloads JavaScript
3. JavaScript runs and builds the page
4. User sees content (slow!)

**Next.js Way (Server-Side Rendering):**
1. Server builds the HTML
2. Browser receives complete HTML (user sees content immediately!)
3. JavaScript loads for interactivity

**Visual Comparison:**
```
Client-Side:  [blank] → [blank] → [loading...] → [content]
Server-Side:  [content] → [interactive content]
```

### App Router (Next.js 13+)

Next.js uses file-based routing. Each folder = a URL path:

```
app/
├── page.tsx              →  /
├── about/page.tsx        →  /about
├── courses/
│   ├── page.tsx          →  /courses
│   └── [slug]/page.tsx   →  /courses/javascript-basics (dynamic)
```

**Special Files:**
- `page.tsx` - The actual page content
- `layout.tsx` - Wrapper around pages (shared header/footer)
- `loading.tsx` - Loading state while page loads
- `error.tsx` - Error state if page fails
- `not-found.tsx` - 404 page

### Server Components vs Client Components

**Design Decision: Server vs Client Components**

Next.js 13+ has TWO types of components:

**Server Components (default):**
```typescript
// No "use client" directive - runs on server
async function CoursesPage() {
  // Can directly access database!
  const courses = await prisma.course.findMany();
  return <div>{courses.map(c => <CourseCard course={c} />)}</div>;
}
```

**Client Components:**
```typescript
"use client" // Must add this at top

function EnrollButton() {
  const [loading, setLoading] = useState(false); // Can use React hooks

  const handleClick = () => {
    // Can handle user interactions
  };

  return <button onClick={handleClick}>Enroll</button>;
}
```

**When to use which:**

| Use Server Component | Use Client Component |
|---------------------|---------------------|
| Fetching data | User interactions (clicks, forms) |
| Accessing backend resources | Using React hooks (useState, useEffect) |
| Keeping secrets (API keys) | Browser-only APIs (localStorage) |
| Static content | Real-time updates |

**Why this matters:** Server Components don't send JavaScript to browser = faster load times!

## Page Deep Dive

### Home Page (`app/(main)/page.tsx`)

The homepage is usually the landing page - first thing users see.

**Typical structure:**
```typescript
export default async function HomePage() {
  // Fetch featured courses on server
  const featuredCourses = await prisma.course.findMany({
    where: { status: 'PUBLISHED' },
    take: 6,
    orderBy: { createdAt: 'desc' },
  });

  return (
    <main>
      {/* Hero Section */}
      <section className="hero">
        <h1>Learn Anything, Anywhere</h1>
        <p>Start your learning journey today</p>
        <Button>Browse Courses</Button>
      </section>

      {/* Featured Courses */}
      <section>
        <h2>Featured Courses</h2>
        <div className="grid grid-cols-3 gap-4">
          {featuredCourses.map(course => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </section>
    </main>
  );
}
```

### Course Detail Page (`app/(main)/courses/[slug]/page.tsx`)

This page shows a single course. The `[slug]` means it's dynamic:
- `/courses/javascript-basics` → slug = "javascript-basics"
- `/courses/python-for-beginners` → slug = "python-for-beginners"

```typescript
interface CourseDetailPageProps {
  params: Promise<{ slug: string }>;  // Next.js passes URL params
}

// Generate metadata for SEO
export async function generateMetadata({ params }: CourseDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const course = await getCourseBySlug(slug);
  return {
    title: course.title,
    description: course.description.slice(0, 160),
  };
}

export default async function CourseDetailPage({ params }: CourseDetailPageProps) {
  const { slug } = await params;

  // Fetch course data
  const course = await getCourseBySlug(slug);
  if (!course) notFound(); // Show 404 if not found

  // Check if user is logged in and enrolled
  const session = await auth.api.getSession({ headers: await headers() });
  let enrollment = null;
  if (session?.user) {
    enrollment = await getEnrollment(course.id);
  }

  // Calculate statistics
  const reviews = await getCourseReviews(course.id);
  const averageRating = reviews.length > 0
    ? reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length
    : 0;

  return (
    <main className="max-w-7xl mx-auto px-4 py-12">
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Content - 2/3 width */}
        <div className="lg:col-span-2">
          {/* Course Header */}
          <Badge>{course.category?.name}</Badge>
          <h1 className="text-3xl font-bold">{course.title}</h1>
          <p>{course.description}</p>

          {/* Course Stats */}
          <div className="flex gap-4">
            <span>By {course.instructor.name}</span>
            <Badge>{course.difficulty}</Badge>
            <span>⭐ {averageRating.toFixed(1)} ({reviews.length} reviews)</span>
            <span>{course._count.enrollments} students</span>
          </div>

          {/* Thumbnail */}
          {course.thumbnail && (
            <Image src={course.thumbnail} alt={course.title} fill />
          )}

          {/* Lessons List */}
          <Card>
            <CardHeader>
              <CardTitle>Course Content</CardTitle>
              <CardDescription>
                {course.lessons.length} lessons
              </CardDescription>
            </CardHeader>
            <CardContent>
              {course.lessons.map((lesson, index) => (
                <div key={lesson.id} className="flex justify-between p-3 border rounded">
                  <span>{index + 1}. {lesson.title}</span>
                  <span>{lesson.duration} min</span>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Reviews Section */}
          <ReviewSection
            courseId={course.id}
            reviews={reviews}
            isEnrolled={!!enrollment}
          />
        </div>

        {/* Sidebar - 1/3 width */}
        <div className="lg:col-span-1">
          <Card className="sticky top-24">
            <CardHeader>
              <CardTitle className="text-2xl">
                {course.price === 0 ? 'Free' : `$${course.price}`}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <EnrollButton
                courseId={course.id}
                isEnrolled={!!enrollment}
                isLoggedIn={!!session?.user}
                price={course.price}
              />

              <div className="space-y-3 mt-4">
                <p>📚 {course.lessons.length} lessons</p>
                <p>🎓 Certificate of completion</p>
                <p>♾️ Lifetime access</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}
```

**Design Decisions in This Page:**

1. **Why `generateMetadata`?**
   - SEO: Search engines see the course title and description
   - Social sharing: When someone shares the link, they see proper preview

2. **Why check enrollment on server?**
   - Security: Can't fake enrollment status
   - Performance: One database query, no client-side loading state

3. **Why sticky sidebar?**
   - UX: Enroll button stays visible as user scrolls through content
   - Common pattern on course platforms (Udemy, Coursera)

## Server Actions - The Magic Bridge

Server Actions are functions that run on the server but can be called from the client.

### How Server Actions Work

```typescript
// src/actions/courses.ts

"use server"  // This makes it a Server Action

import { prisma } from "@/lib/prisma";
import { requireInstructor } from "@/lib/auth-helpers";
import { createCourseSchema } from "@/lib/validation";
import { revalidatePath } from "next/cache";

export async function createCourse(data: CreateCourseValues) {
  // 1. Check authentication
  const user = await requireInstructor();  // Throws if not instructor

  // 2. Validate input
  const validData = createCourseSchema.parse(data);

  // 3. Create in database
  const course = await prisma.course.create({
    data: {
      title: validData.title,
      slug: generateSlug(validData.title),
      description: validData.description,
      price: validData.price,
      difficulty: validData.difficulty,
      instructorId: user.id,
      status: "DRAFT",
    },
  });

  // 4. Refresh the page cache
  revalidatePath("/instructor/courses");

  return { success: true, course };
}
```

**Using Server Actions in Components:**

```typescript
"use client"

import { createCourse } from "@/actions/courses";
import { useState } from "react";

function CreateCourseForm() {
  const [loading, setLoading] = useState(false);

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    try {
      const result = await createCourse({
        title: formData.get("title") as string,
        description: formData.get("description") as string,
        price: Number(formData.get("price")),
        difficulty: formData.get("difficulty") as string,
      });

      if (result.success) {
        toast.success("Course created!");
        router.push(`/instructor/courses/${result.course.id}`);
      }
    } catch (error) {
      toast.error("Failed to create course");
    }
    setLoading(false);
  }

  return (
    <form action={handleSubmit}>
      <Input name="title" placeholder="Course Title" />
      <Textarea name="description" placeholder="Description" />
      <Input name="price" type="number" placeholder="Price" />
      <Select name="difficulty">
        <option value="BEGINNER">Beginner</option>
        <option value="INTERMEDIATE">Intermediate</option>
        <option value="ADVANCED">Advanced</option>
      </Select>
      <Button type="submit" disabled={loading}>
        {loading ? "Creating..." : "Create Course"}
      </Button>
    </form>
  );
}
```

**Design Decision: Server Actions vs API Routes**

**What we chose:** Server Actions for most mutations

**Alternative:** Traditional API routes
```typescript
// app/api/courses/route.ts
export async function POST(request: Request) {
  const data = await request.json();
  // ... create course
  return Response.json({ course });
}

// Client calls it with fetch:
const response = await fetch('/api/courses', {
  method: 'POST',
  body: JSON.stringify(data),
});
```

**Why Server Actions:**
- Less boilerplate code
- Automatic TypeScript types
- Easier to call from components
- Built-in form handling

**When to use API routes instead:**
- When called from external services (webhooks)
- When you need to return specific HTTP headers
- When building a public API for others to use

**What we use API routes for:**
- `/api/auth/[...all]` - Better Auth needs HTTP routes
- `/api/webhooks/stripe` - Stripe sends HTTP requests

## Validation with Zod

All user input must be validated. We use Zod for this.

```typescript
// src/lib/validation.ts

import z from "zod";

// Password must be strong
export const passwordSchema = z
  .string()
  .min(1, { message: "Password is required" })
  .min(8, { message: "Password must be at least 8 characters" })
  .regex(/[^A-Za-z0-9]/, {
    message: "Password must contain at least one special character",
  });

// Course creation validation
export const createCourseSchema = z.object({
  title: z
    .string()
    .min(3, { message: "Title must be at least 3 characters" })
    .max(100, { message: "Title must be less than 100 characters" }),
  description: z
    .string()
    .min(10, { message: "Description must be at least 10 characters" })
    .max(5000, { message: "Description must be less than 5000 characters" }),
  categoryId: z.string().optional().nullable(),
  difficulty: z.enum(["BEGINNER", "INTERMEDIATE", "ADVANCED"], {
    message: "Please select a valid difficulty level",
  }),
  price: z
    .number()
    .min(0, { message: "Price cannot be negative" })
    .max(9999.99, { message: "Price cannot exceed 9999.99" }),
  thumbnail: z.string().url({ message: "Please enter a valid URL" }).optional().nullable(),
});

// Review validation
export const createReviewSchema = z.object({
  rating: z
    .number()
    .min(1, { message: "Rating must be at least 1" })
    .max(5, { message: "Rating cannot exceed 5" }),
  comment: z
    .string()
    .max(1000, { message: "Review must be less than 1000 characters" })
    .optional(),
});
```

**Why Validate?**

Without validation:
```typescript
// User sends: { price: -100, title: "" }
// Database accepts it! Now we have corrupt data.
```

With validation:
```typescript
createCourseSchema.parse({ price: -100, title: "" });
// Throws: "Price cannot be negative", "Title must be at least 3 characters"
```

**Design Decision: Validate on Both Sides**

**What we do:** Validate on frontend AND backend

**Why frontend:** Better UX - show errors immediately without server round-trip

**Why backend:** Security - someone could bypass the frontend (using API directly)

```
User Input
    ↓
[Frontend Validation] → Show errors to user
    ↓
[Server Action]
    ↓
[Backend Validation] → Reject if invalid
    ↓
[Database]
```

## Components - Building Blocks

### UI Components (shadcn/ui)

We use pre-built components from shadcn/ui. These are NOT a library you install - they're code you copy into your project.

```typescript
// src/components/ui/button.tsx

import { cva, type VariantProps } from "class-variance-authority";

const buttonVariants = cva(
  // Base styles
  "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline: "border border-input bg-background hover:bg-accent",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export function Button({ className, variant, size, ...props }) {
  return (
    <button
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}
```

**Usage:**
```tsx
<Button>Default</Button>
<Button variant="destructive">Delete</Button>
<Button variant="outline" size="lg">Learn More</Button>
```

**Design Decision: shadcn/ui vs Component Libraries**

| Option | Pros | Cons |
|--------|------|------|
| **shadcn/ui** (our choice) | Full control, customize anything | More setup, must maintain |
| **Material UI** | Ready to use, lots of components | Harder to customize, large bundle |
| **Chakra UI** | Good defaults, accessible | Opinionated styling |
| **Headless UI** | Unstyled, very flexible | Must write all styles yourself |

**Why shadcn/ui:**
- Code lives in YOUR project (not node_modules)
- Can modify any component
- Uses Tailwind CSS (already in our stack)
- Modern, accessible by default

### Custom Components

**CourseCard - Displays Course Preview:**

```typescript
// src/components/courses/course-card.tsx

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/utils";

interface CourseCardProps {
  course: {
    id: string;
    title: string;
    slug: string;
    description: string;
    thumbnail: string | null;
    price: number;
    difficulty: string;
    instructor: { name: string; image: string | null };
    category: { name: string } | null;
    _count: { enrollments: number; lessons: number };
  };
}

export function CourseCard({ course }: CourseCardProps) {
  return (
    <Link href={`/courses/${course.slug}`}>
      <Card className="h-full hover:shadow-lg transition-shadow">
        {/* Thumbnail */}
        <div className="relative aspect-video">
          {course.thumbnail ? (
            <Image
              src={course.thumbnail}
              alt={course.title}
              fill
              className="object-cover rounded-t-lg"
            />
          ) : (
            <div className="w-full h-full bg-muted flex items-center justify-center">
              No Image
            </div>
          )}
        </div>

        <CardHeader>
          {/* Category badge */}
          {course.category && (
            <Badge variant="secondary" className="w-fit">
              {course.category.name}
            </Badge>
          )}

          {/* Title */}
          <h3 className="font-semibold line-clamp-2">{course.title}</h3>

          {/* Instructor */}
          <p className="text-sm text-muted-foreground">
            By {course.instructor.name}
          </p>
        </CardHeader>

        <CardContent>
          {/* Stats */}
          <div className="flex justify-between text-sm">
            <span>{course._count.lessons} lessons</span>
            <span>{course._count.enrollments} students</span>
          </div>

          {/* Price and difficulty */}
          <div className="flex justify-between items-center mt-2">
            <Badge>{course.difficulty}</Badge>
            <span className="font-bold">
              {course.price === 0 ? "Free" : formatPrice(course.price)}
            </span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
```

**Design Decisions:**

1. **Why `line-clamp-2` on title?**
   - Prevents long titles from breaking card layout
   - Shows ellipsis (...) if text is too long

2. **Why `aspect-video` for thumbnail?**
   - Consistent 16:9 ratio for all cards
   - No layout shifts when images load

3. **Why Link wraps entire card?**
   - Entire card is clickable - better UX
   - Semantic HTML - it's clearly a link

---

# PART 8: AUTHENTICATION - KEEPING USERS SAFE

Authentication is how we verify WHO a user is. Authorization is what they're ALLOWED to do.

## Authentication vs Authorization

```
Authentication: "Who are you?"  → Login with email/password
Authorization:  "What can you do?" → Only instructors can create courses
```

## How Better Auth Works

We use Better Auth - a modern authentication library for Next.js.

### Setting Up Authentication (`src/lib/auth.ts`)

```typescript
import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import prisma from "./prisma";

export const auth = betterAuth({
  // Store sessions in our database
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),

  // Social login providers
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    },
    github: {
      clientId: process.env.GITHUB_CLIENT_ID!,
      clientSecret: process.env.GITHUB_CLIENT_SECRET!,
    },
  },

  // Email/password settings
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: true,
    async sendResetPassword({ user, url }) {
      await sendEmail({
        to: user.email,
        subject: "Reset Your Password",
        html: getPasswordResetEmailTemplate(url, user.name),
      });
    },
  },

  // Email verification
  emailVerification: {
    sendOnSignUp: true,
    autoSignInAfterVerification: true,
    async sendVerificationEmail({ user, url }) {
      await sendEmail({
        to: user.email,
        subject: "Verify Your Email",
        html: getVerificationEmailTemplate(url, user.name),
      });
    },
  },

  // Custom user fields
  user: {
    additionalFields: {
      role: { type: "string", input: false },  // Can't set role during signup
    },
  },

  // Validation hooks
  hooks: {
    before: createAuthMiddleware(async (ctx) => {
      // Check password strength on signup/reset
      if (ctx.path === "/sign-up/email" || ctx.path === "/reset-password") {
        const password = ctx.body.password || ctx.body.newPassword;
        const { error } = passwordSchema.safeParse(password);
        if (error) {
          throw new APIError("BAD_REQUEST", {
            message: "Password not strong enough",
          });
        }
      }
    }),
  },
});
```

**Design Decision: Better Auth vs Other Options**

| Option | Pros | Cons |
|--------|------|------|
| **Better Auth** (our choice) | Modern, type-safe, flexible | Newer, smaller community |
| **NextAuth.js** | Very popular, lots of examples | Can be confusing, many versions |
| **Clerk** | Zero setup, fully managed | Costs money, less control |
| **Auth0** | Enterprise features, reliable | Complex, expensive at scale |
| **Build your own** | Full control | Security risks, lots of work |

**Why Better Auth:**
- Made specifically for Next.js App Router
- Excellent TypeScript support
- Flexible - can customize everything
- Supports sessions stored in our database (important for "logout everywhere")

**What could be better:**
- **Clerk** would be faster to set up (but costs money)
- **Auth.js (NextAuth v5)** has larger community and more providers
- Could add **2FA/MFA** for extra security

### The Authentication Flow

**Sign Up:**
```
User fills form → Submit → Server validates → Create user → Send verification email
                                                              ↓
                              User clicks email link → Verify email → Auto sign in
```

**Sign In:**
```
User enters email/password → Submit → Server checks credentials
                                              ↓
                                    Correct? → Create session → Set cookie → Redirect
                                    Wrong?  → Show error
```

**OAuth (Google/GitHub):**
```
User clicks "Sign in with Google" → Redirect to Google → User approves
                                                              ↓
                    Create/link account ← Google sends user data ← Redirect back
```

### Session Management

When a user logs in, we create a **session** in the database:

```typescript
model Session {
  id        String   @id
  expiresAt DateTime              // When does this expire?
  token     String   @unique      // Random string (the "key")
  userId    String                // Which user?
  ipAddress String?               // For security logging
  userAgent String?               // What browser/device?
}
```

The session token is stored in a **cookie** in the user's browser:

```
Browser Cookie: better-auth.session_token=abc123xyz...
```

Every request sends this cookie, and we look up the session to identify the user.

**Design Decision: Cookies vs Local Storage**

| Method | Pros | Cons |
|--------|------|------|
| **Cookies** (our choice) | HttpOnly flag prevents JS access, automatic in requests | Size limits, CORS complexity |
| **Local Storage** | Easy to use, large storage | Vulnerable to XSS attacks |
| **Session Storage** | Same as local, clears on tab close | Still XSS vulnerable |

**Why Cookies:**
- `HttpOnly` flag means JavaScript can't read it (XSS protection)
- `Secure` flag means only sent over HTTPS
- Automatic with every request

### Role-Based Access Control (RBAC)

We have three roles:

```
ADMIN      → Can do everything
INSTRUCTOR → Can create/manage courses
STUDENT    → Can enroll and learn (default)
```

**Protecting Routes:**

```typescript
// src/lib/auth-helpers.ts

export const ROLES = {
  ADMIN: "ADMIN",
  INSTRUCTOR: "INSTRUCTOR",
  STUDENT: "STUDENT",
} as const;

// Require any logged-in user
export async function requireAuth() {
  const session = await getServerSession();
  if (!session?.user) {
    throw new Error("Unauthorized");
  }
  return session.user;
}

// Require specific role
export async function requireAdmin() {
  const user = await requireAuth();
  if (user.role !== ROLES.ADMIN) {
    throw new Error("Admin access required");
  }
  return user;
}

export async function requireInstructor() {
  const user = await requireAuth();
  if (user.role !== ROLES.INSTRUCTOR && user.role !== ROLES.ADMIN) {
    throw new Error("Instructor access required");
  }
  return user;
}

// Check if user owns a resource (or is admin)
export async function requireResourceAccess(ownerId: string) {
  const user = await requireAuth();
  if (user.id !== ownerId && user.role !== ROLES.ADMIN) {
    throw new Error("You don't have access to this resource");
  }
  return user;
}
```

**Using in Server Actions:**

```typescript
// Only instructors can create courses
export async function createCourse(data: CreateCourseValues) {
  const user = await requireInstructor();  // Throws if not instructor
  // ... create course with user.id as instructor
}

// Only course owner (or admin) can update
export async function updateCourse(courseId: string, data: UpdateCourseValues) {
  const course = await prisma.course.findUnique({ where: { id: courseId } });
  if (!course) throw new Error("Course not found");

  const user = await requireResourceAccess(course.instructorId);  // Checks ownership
  // ... update course
}
```

### Email Verification

Why require email verification?
1. Prevents fake accounts
2. Ensures user owns the email
3. Enables password reset

**The Flow:**

```typescript
// User signs up → Store user with emailVerified: false
// → Generate random verification token
// → Store token in Verification table (expires in 24 hours)
// → Send email with link: /verify?token=abc123

// User clicks link → Look up token
// → Check not expired
// → Set user.emailVerified = true
// → Delete token
// → Auto sign in
```

### Password Security

**Never store passwords in plain text!**

```typescript
// BAD - Anyone with database access sees passwords
user.password = "mypassword123"

// GOOD - Store hash (one-way encryption)
user.password = "$2a$10$N9qo8uLOickgx2ZMRZoMye..."  // Can't reverse this
```

We use **bcrypt** for hashing:

```typescript
// When user creates account:
const hashedPassword = await bcrypt.hash(password, 10);  // 10 = salt rounds

// When user logs in:
const isValid = await bcrypt.compare(enteredPassword, storedHash);
```

**Password Requirements (defined in validation.ts):**
- Minimum 8 characters
- At least one special character (!@#$%^&* etc.)

**Design Decision: Password Requirements**

**What we chose:** 8 chars + special character

**What could be better:**
- Could require uppercase + lowercase + number
- Could check against common password lists
- Could use zxcvbn library for strength estimation
- Could support passkeys (passwordless)

---

# PART 9: FEATURES DEEP DIVE

Let's walk through the major features and how they work.

## Feature 1: Course Browsing

### The Courses Page (`/courses`)

**What users see:**
- Grid of course cards
- Search box
- Filters (category, difficulty, price)
- Pagination

**How it works:**

```typescript
// app/(main)/courses/page.tsx

export default async function CoursesPage({ searchParams }) {
  // Get filter values from URL
  const { search, category, difficulty, page } = await searchParams;

  // Fetch filtered courses from database
  const { courses, nextCursor, hasMore } = await getCourses({
    search,
    category,
    difficulty,
  }, page);

  // Get categories for filter dropdown
  const categories = await getCategories();

  return (
    <main>
      {/* Filter Bar */}
      <CourseFilters
        categories={categories}
        currentFilters={{ search, category, difficulty }}
      />

      {/* Course Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map(course => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>

      {/* Pagination */}
      {hasMore && <LoadMoreButton cursor={nextCursor} />}
    </main>
  );
}
```

**Design Decision: Cursor vs Offset Pagination**

| Method | How it works | Pros | Cons |
|--------|--------------|------|------|
| **Cursor** (our choice) | "Get items after this ID" | Fast, handles new items | Can't jump to page 5 |
| **Offset** | "Skip 20, take 10" | Can jump to any page | Slow on large datasets, duplicates possible |

**Why cursor:** Better performance and consistency when data changes

## Feature 2: Enrollment & Payment

### Free Course Enrollment

```typescript
// actions/enrollments.ts

export async function enrollInCourse(courseId: string) {
  const user = await requireAuth();

  const course = await prisma.course.findUnique({ where: { id: courseId } });
  if (!course) throw new Error("Course not found");

  // Check if already enrolled
  const existing = await prisma.enrollment.findUnique({
    where: { userId_courseId: { userId: user.id, courseId } },
  });
  if (existing) throw new Error("Already enrolled");

  // Create enrollment
  const enrollment = await prisma.enrollment.create({
    data: { userId: user.id, courseId },
  });

  revalidatePath(`/courses/${course.slug}`);
  return enrollment;
}
```

### Paid Course Enrollment (Stripe)

**The Payment Flow:**

```
1. User clicks "Enroll" on paid course
        ↓
2. Create Stripe Checkout Session (server)
        ↓
3. Redirect user to Stripe payment page
        ↓
4. User enters card details on Stripe (secure)
        ↓
5. Payment successful → Stripe calls our webhook
        ↓
6. Webhook creates enrollment + payment record
        ↓
7. User redirected to success page
```

**Creating Checkout Session:**

```typescript
// actions/payments.ts

export async function createCheckoutSession(courseId: string) {
  const user = await requireAuth();
  const course = await prisma.course.findUnique({ where: { id: courseId } });

  if (!course) throw new Error("Course not found");
  if (Number(course.price) === 0) throw new Error("This course is free");

  // Create Stripe checkout session
  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    payment_method_types: ["card"],
    line_items: [{
      price_data: {
        currency: "usd",
        product_data: {
          name: course.title,
          description: course.description.slice(0, 500),
          images: course.thumbnail ? [course.thumbnail] : [],
        },
        unit_amount: formatAmountForStripe(Number(course.price)),  // Convert to cents
      },
      quantity: 1,
    }],
    metadata: {
      courseId: course.id,
      userId: user.id,
    },
    success_url: `${process.env.NEXT_PUBLIC_APP_URL}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/courses/${course.slug}`,
  });

  return { url: session.url };
}
```

**Webhook Handler:**

```typescript
// app/api/webhooks/stripe/route.ts

export async function POST(request: Request) {
  const body = await request.text();
  const signature = headers().get("stripe-signature");

  // Verify webhook is really from Stripe
  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
  } catch (err) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  // Handle the event
  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const { courseId, userId } = session.metadata!;

    // Create enrollment
    await prisma.enrollment.create({
      data: { userId, courseId },
    });

    // Record payment
    await prisma.payment.create({
      data: {
        userId,
        courseId,
        amount: session.amount_total! / 100,
        status: "COMPLETED",
        stripeSessionId: session.id,
      },
    });
  }

  return NextResponse.json({ received: true });
}
```

**Design Decision: Why Webhooks?**

**Alternative:** Check payment status on redirect
```typescript
// When user returns to success page:
const session = await stripe.checkout.sessions.retrieve(sessionId);
if (session.payment_status === "paid") {
  // Create enrollment
}
```

**Problem:** User might close browser, lose connection, etc.

**Why webhooks:** Stripe GUARANTEES to call our webhook. Even if user's browser crashes, enrollment gets created.

## Feature 3: Progress Tracking

### Marking Lessons Complete

```typescript
// actions/lessons.ts

export async function markLessonComplete(lessonId: string) {
  const user = await requireAuth();

  const lesson = await prisma.lesson.findUnique({
    where: { id: lessonId },
    include: { course: true },
  });

  if (!lesson) throw new Error("Lesson not found");

  // Verify user is enrolled
  const enrollment = await prisma.enrollment.findUnique({
    where: { userId_courseId: { userId: user.id, courseId: lesson.courseId } },
  });

  if (!enrollment) throw new Error("Not enrolled in this course");

  // Mark lesson complete
  await prisma.lessonProgress.upsert({
    where: { userId_lessonId: { userId: user.id, lessonId } },
    create: { userId: user.id, lessonId, isCompleted: true, completedAt: new Date() },
    update: { isCompleted: true, completedAt: new Date() },
  });

  // Recalculate course progress
  const totalLessons = await prisma.lesson.count({
    where: { courseId: lesson.courseId, isPublished: true },
  });
  const completedLessons = await prisma.lessonProgress.count({
    where: { userId: user.id, lesson: { courseId: lesson.courseId }, isCompleted: true },
  });

  const progressPercent = Math.round((completedLessons / totalLessons) * 100);

  await prisma.enrollment.update({
    where: { id: enrollment.id },
    data: {
      progressPercent,
      completedAt: progressPercent === 100 ? new Date() : null,
    },
  });

  revalidatePath(`/learn/${lesson.course.slug}`);
}
```

### Certificate Generation

When `progressPercent === 100`, user can view their certificate:

```typescript
// app/(main)/certificates/[enrollmentId]/page.tsx

export default async function CertificatePage({ params }) {
  const { enrollmentId } = await params;
  const user = await requireAuth();

  const enrollment = await prisma.enrollment.findUnique({
    where: { id: enrollmentId },
    include: {
      course: { include: { instructor: true } },
      user: true,
    },
  });

  if (!enrollment) notFound();
  if (enrollment.userId !== user.id) throw new Error("Forbidden");
  if (enrollment.progressPercent < 100) {
    throw new Error("Course not completed");
  }

  return (
    <div className="certificate">
      <h1>Certificate of Completion</h1>
      <p>This certifies that</p>
      <h2>{enrollment.user.name}</h2>
      <p>has successfully completed</p>
      <h3>{enrollment.course.title}</h3>
      <p>Instructed by {enrollment.course.instructor.name}</p>
      <p>Completed on {format(enrollment.completedAt, "MMMM d, yyyy")}</p>
    </div>
  );
}
```

## Feature 4: Instructor Dashboard

### Course Management

**Creating a Course:**

1. Instructor fills form (title, description, category, price, difficulty)
2. Course created with status = "DRAFT"
3. Instructor adds lessons
4. Instructor publishes course (requires at least 1 lesson)

**Course Statuses:**

```
DRAFT      → Being worked on, not visible to students
PUBLISHED  → Live, students can enroll
ARCHIVED   → Hidden from new students, existing students keep access
```

**Analytics:**

```typescript
// actions/instructor.ts

export async function getInstructorAnalytics() {
  const user = await requireInstructor();

  const courses = await prisma.course.findMany({
    where: { instructorId: user.id },
    include: {
      _count: { select: { enrollments: true, reviews: true } },
      enrollments: { select: { progressPercent: true, completedAt: true } },
      reviews: { select: { rating: true } },
      payments: { where: { status: "COMPLETED" }, select: { amount: true } },
    },
  });

  return courses.map(course => ({
    id: course.id,
    title: course.title,
    totalStudents: course._count.enrollments,
    totalRevenue: course.payments.reduce((sum, p) => sum + Number(p.amount), 0),
    averageRating: course.reviews.length > 0
      ? course.reviews.reduce((sum, r) => sum + r.rating, 0) / course.reviews.length
      : 0,
    completionRate: course.enrollments.length > 0
      ? course.enrollments.filter(e => e.completedAt).length / course.enrollments.length * 100
      : 0,
  }));
}
```

## Feature 5: Admin Panel

### User Management

```typescript
// actions/admin.ts

export async function updateUserRole(userId: string, role: string) {
  await requireAdmin();

  // Validate role
  if (!["ADMIN", "INSTRUCTOR", "STUDENT"].includes(role)) {
    throw new Error("Invalid role");
  }

  // Can't demote yourself
  const currentUser = await requireAuth();
  if (userId === currentUser.id) {
    throw new Error("Cannot change your own role");
  }

  await prisma.user.update({
    where: { id: userId },
    data: { role },
  });

  revalidatePath("/admin/users");
}

export async function banUser(userId: string, reason: string) {
  const admin = await requireAdmin();

  // Can't ban yourself
  if (userId === admin.id) {
    throw new Error("Cannot ban yourself");
  }

  await prisma.user.update({
    where: { id: userId },
    data: {
      banned: true,
      bannedAt: new Date(),
      bannedReason: reason,
    },
  });

  // Delete their sessions (logs them out)
  await prisma.session.deleteMany({ where: { userId } });

  revalidatePath("/admin/users");
}
```

### Instructor Applications

```typescript
// actions/admin.ts

export async function reviewApplication(applicationId: string, approved: boolean, notes?: string) {
  const admin = await requireAdmin();

  const application = await prisma.instructorApplication.findUnique({
    where: { id: applicationId },
    include: { user: true },
  });

  if (!application) throw new Error("Application not found");

  // Update application
  await prisma.instructorApplication.update({
    where: { id: applicationId },
    data: {
      status: approved ? "APPROVED" : "REJECTED",
      reviewedAt: new Date(),
      reviewedBy: admin.id,
      reviewNotes: notes,
    },
  });

  // If approved, update user role
  if (approved) {
    await prisma.user.update({
      where: { id: application.userId },
      data: { role: "INSTRUCTOR" },
    });
  }

  // TODO: Send email notification to applicant

  revalidatePath("/admin/applications");
}
```

---

# PART 10: HOW EVERYTHING CONNECTS

## The Complete Data Flow

Let's trace what happens when a user enrolls in a paid course:

```
1. USER CLICKS "ENROLL NOW"
   │
   └─→ EnrollButton component (client) calls createCheckoutSession action

2. SERVER ACTION RUNS
   │
   ├─→ requireAuth() checks session cookie
   ├─→ Fetch course from database
   ├─→ Call Stripe API to create checkout session
   └─→ Return Stripe checkout URL

3. REDIRECT TO STRIPE
   │
   └─→ User sees Stripe's payment page (we never see card numbers!)

4. USER COMPLETES PAYMENT
   │
   └─→ Stripe processes payment, calls our webhook

5. WEBHOOK RECEIVES EVENT
   │
   ├─→ Verify signature (prove it's from Stripe)
   ├─→ Extract courseId and userId from metadata
   ├─→ Create Enrollment record
   ├─→ Create Payment record
   └─→ Return 200 OK to Stripe

6. USER REDIRECTED TO SUCCESS PAGE
   │
   └─→ Show "You're enrolled!" message

7. USER VISITS COURSE
   │
   └─→ Enrollment exists → Show lessons
```

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         USER'S BROWSER                          │
│                                                                 │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐            │
│  │  React      │  │  Cookies    │  │  Local      │            │
│  │  Components │  │  (Session)  │  │  Storage    │            │
│  └──────┬──────┘  └──────┬──────┘  └─────────────┘            │
└─────────┼────────────────┼──────────────────────────────────────┘
          │                │
          │ HTTP Requests  │ (Session Token in Cookie)
          ▼                ▼
┌─────────────────────────────────────────────────────────────────┐
│                      NEXT.JS SERVER                             │
│                                                                 │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │                    APP ROUTER                            │   │
│  │  ┌────────────┐  ┌────────────┐  ┌────────────┐        │   │
│  │  │   Pages    │  │   Server   │  │    API     │        │   │
│  │  │   (SSR)    │  │   Actions  │  │   Routes   │        │   │
│  │  └─────┬──────┘  └─────┬──────┘  └─────┬──────┘        │   │
│  └────────┼───────────────┼───────────────┼────────────────┘   │
│           │               │               │                     │
│           ▼               ▼               ▼                     │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │                    SHARED LIBS                           │   │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐   │   │
│  │  │  Auth    │ │  Prisma  │ │  Stripe  │ │  Email   │   │   │
│  │  │ (Better) │ │  Client  │ │  Client  │ │ (Resend) │   │   │
│  │  └────┬─────┘ └────┬─────┘ └────┬─────┘ └────┬─────┘   │   │
│  └───────┼────────────┼────────────┼────────────┼──────────┘   │
└──────────┼────────────┼────────────┼────────────┼───────────────┘
           │            │            │            │
           ▼            ▼            ▼            ▼
┌──────────────┐ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐
│  PostgreSQL  │ │   Stripe     │ │   Resend     │ │   Google/    │
│  (Supabase)  │ │   Servers    │ │   Servers    │ │   GitHub     │
└──────────────┘ └──────────────┘ └──────────────┘ └──────────────┘
```

## The Request Lifecycle

```typescript
// What happens for: GET /courses/javascript-basics

1. Browser sends request
   GET /courses/javascript-basics
   Cookie: better-auth.session_token=xyz123

2. Next.js routes to page
   app/(main)/courses/[slug]/page.tsx

3. Page component executes (on server)
   async function CourseDetailPage({ params }) {
     const { slug } = await params;  // "javascript-basics"

4. Fetch data from database
     const course = await getCourseBySlug(slug);
     // Prisma query to PostgreSQL

5. Check authentication (optional)
     const session = await auth.api.getSession({...});
     // Looks up session in database using cookie token

6. Render React to HTML
     return <main>...</main>;
     // Server renders HTML string

7. Send response to browser
   HTTP 200 OK
   Content-Type: text/html
   <html>...rendered page...</html>

8. Browser displays page
   Hydration: React takes over for interactivity
```

---

# PART 11: RUNNING THE PROJECT

## Prerequisites

You need these installed:
- **Node.js** (v18 or higher) - JavaScript runtime
- **npm** or **pnpm** - Package manager
- **Git** - Version control

## Environment Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd learning-platform
```

### 2. Set Up the Server

```bash
cd server
npm install                    # Install dependencies
cp .env.example .env          # Create environment file
```

Edit `.env`:
```
DATABASE_URL="postgresql://user:password@host:5432/database"
JWT_SECRET="your-super-secret-key-at-least-32-characters"
CORS_ORIGIN="http://localhost:3000"
PORT=5000
```

```bash
npm run db:push               # Create database tables
npm run dev                   # Start server
```

### 3. Set Up the Client

```bash
cd ../client
npm install                   # Install dependencies
cp .env.example .env          # Create environment file
```

Edit `.env`:
```
NEXT_PUBLIC_API_URL="http://localhost:5000/api"
DATABASE_URL="postgresql://user:password@host:5432/database"

# Authentication
BETTER_AUTH_SECRET="another-secret-key-32-chars"
BETTER_AUTH_URL="http://localhost:3000"

# OAuth (optional)
GOOGLE_CLIENT_ID="..."
GOOGLE_CLIENT_SECRET="..."
GITHUB_CLIENT_ID="..."
GITHUB_CLIENT_SECRET="..."

# Stripe (for payments)
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_..."

# Email (for verification)
RESEND_API_KEY="re_..."
```

```bash
npm run dev                   # Start client
```

### 4. Access the Application

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5000/api
- **Health Check:** http://localhost:5000/health

## Common Commands

**Server:**
```bash
npm run dev          # Development mode with hot reload
npm run build        # Build for production
npm run start        # Run production build
npm run db:push      # Sync schema to database
npm run db:migrate   # Create migration file
npm run db:studio    # Open Prisma Studio (database GUI)
npm run db:seed      # Seed database with sample data
```

**Client:**
```bash
npm run dev          # Development mode
npm run build        # Build for production
npm run start        # Run production build
npm run lint         # Check for code issues
npm run test         # Run Playwright tests
npm run test:ui      # Run tests with visual UI
```

---

# CONCLUSION: WHAT YOU'VE LEARNED

Congratulations! You now understand:

1. **Web Development Basics**
   - How HTTP requests/responses work
   - The role of HTML, CSS, and JavaScript
   - What frameworks do and why we use them

2. **Database Design**
   - How to model data with relationships
   - Why we make certain schema decisions
   - Trade-offs between different approaches

3. **Backend Architecture**
   - Clean Architecture and separation of concerns
   - RESTful API design
   - Middleware, controllers, and repositories
   - Error handling strategies

4. **Frontend Architecture**
   - Server vs Client components
   - File-based routing in Next.js
   - Server Actions for mutations
   - Form handling and validation

5. **Authentication & Security**
   - Session-based authentication
   - Role-based access control
   - Password hashing
   - OAuth integration

6. **Real-World Features**
   - Payment processing with Stripe
   - Email verification
   - Progress tracking
   - Admin dashboards

## What Could Be Improved

This project is a great starting point, but production systems often need:

1. **Testing** - More unit tests, integration tests
2. **Error Monitoring** - Sentry or similar for tracking errors
3. **Analytics** - User behavior tracking
4. **CDN** - Image/video optimization and caching
5. **Search** - Full-text search with Elasticsearch or Algolia
6. **Real-time** - WebSockets for live notifications
7. **Mobile App** - React Native version
8. **Accessibility** - WCAG compliance audit
9. **Internationalization** - Multiple languages
10. **Rate Limiting** - More sophisticated abuse prevention

## Next Steps for Learning

1. **Read the actual code** - This guide explains concepts; the code shows implementation
2. **Try modifying features** - Best way to learn is by doing
3. **Add a new feature** - Maybe wishlists, coupons, or quizzes
4. **Deploy it** - Experience real deployment challenges
5. **Build something similar** - Apply these patterns to your own project

---

*This guide was created to help beginners understand full-stack web development through a real-world example. Keep learning, keep building!*
