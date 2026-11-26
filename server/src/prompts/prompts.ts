// prompts/prompt.ts

// ------------------------------------------------------------------ PROMPTS ------------------------------------------------------------------
export const prompt1 = `Tell me who are you? and what tools access do you have?`;
export const prompt2 = `Please tell me whats written inside README.md file of this project.`;
export const prompt3 = `Can you create a new folder in this project named Groq-Landing-Page, and inside create 3 files: 1.html 2.css 3.js , and for now just create your favourite landing page using these files, make sure it looks like actual landing page with navbar, footer, contact, services, about-us sections.`;

export const prompt4 = `
Create a simple, functional, responsive To-Do app.

IMPORTANT:
- First create a new folder named "To-do".
- You have READ-ONLY access to the existing codebase.
- You may create, edit, and delete files ONLY inside the "To-do" folder.
- Never modify anything outside "To-do".

FEATURES:
- Add, edit, delete, and complete tasks.
- All, Active, and Completed filters.
- Basic task search.
- Save tasks using localStorage.

DESIGN:
- Clean, modern, minimal, responsive UI.

Keep the implementation simple. Do not overthink, overengineer, or spend excessive time reasoning. Use the existing stack where appropriate; otherwise use HTML, CSS, and Vanilla JavaScript.

Test the basic functionality and briefly report the files created and verification results.
`;

export const prompt5 = `
Build a modern, professional, responsive **construction company website** inside a new folder named Construction-Website.

### Requirements

Create a complete landing page for a fictional construction company named **BuildCraft Constructions**.

The website should include these sections:

1. **Home / Hero**
   - Strong headline and short description
   - Background construction-related image
   - "Get a Quote" and "Our Services" buttons

2. **About Us**
   - Company introduction
   - Experience, projects completed, and client satisfaction statistics

3. **Services**
   - Residential Construction
   - Commercial Construction
   - Renovation & Remodeling
   - Architecture & Planning
   - Each service should have an icon, title, and short description

4. **Why Choose Us**
   - Quality materials
   - Experienced team
   - On-time delivery
   - Transparent pricing

5. **Our Projects**
   - Display 3–4 sample construction projects with images and descriptions

6. **Contact Us**
   - Contact information
   - Contact form with name, email, phone, and message
   - Basic JavaScript form validation and success message

7. **Footer**
   - Company information
   - Quick navigation links
   - Contact details
   - Social media links

### Design Requirements
- Professional construction-industry design.
- Use a combination of dark charcoal, white, and construction orange.
- Modern typography, clean spacing, subtle shadows, and smooth hover effects.
- Fully responsive on desktop, tablet, and mobile.
- Use high-quality construction-related images.
- Add a responsive navigation bar with a working mobile hamburger menu.
- Add smooth scrolling between sections.
- Add a back-to-top button.

### Technical Requirements
- Use only HTML, CSS, and vanilla JavaScript.
- Create exactly these files:
  - index.html
  - style.css
  - script.js
- No frameworks or unnecessary dependencies.
- Keep the code clean, modular, and readable.

### Important Execution Rules
- Create and modify files only inside Construction-Website/.
- Do not modify or delete anything outside that folder.
- Inspect the existing local VS Code codebase before making changes.
- Do not overcomplicate the implementation.
- Ensure all navigation links, buttons, mobile menu, and form validation work.
- Run available checks and fix any errors before finishing.

At the end, report:
- Files created
- Features implemented
- Checks performed
- Any functionality that still needs manual browser testing.
`;

export const prompt6 = `
# Build a Beautiful To-Do Application — "Daily Journal"

Build a simple, polished, fully functional To-Do application inside a new folder named Daily-Journal.

## 1. Design Concept

Use a **Paper & Ink / Personal Journal metaphor**.

Imagine a beautiful personal productivity journal where users write down their daily tasks, organize their priorities, and check off completed work.

The interface should feel like a premium digital notebook rather than a typical boring To-Do application.

Design inspiration:
- Warm off-white paper background.
- Dark ink typography.
- Subtle paper textures or notebook-inspired details.
- Muted green or terracotta accents.
- Elegant typography and generous whitespace.
- Soft shadows, thin borders, and subtle animations.
- A clean, calm, distraction-free experience.

You have creative freedom to make the design visually impressive while keeping it practical.

## 2. Application Layout

### Sidebar
- App logo and name: Daily Journal.
- Navigation: All Tasks, Today, Upcoming, Completed.
- Task counts beside navigation items.
- A small motivational quote or daily productivity message.

### Main Content
- Greeting such as "Good morning, let's make today count."
- Today's date.
- A prominent task input with an Add Task button.
- Task list with:
  - Checkbox to complete a task.
  - Task title.
  - Optional description.
  - Priority indicator (Low, Medium, High).
  - Due date.
  - Edit and delete actions.

### Right Panel or Summary Section
- Tasks completed today.
- Pending tasks.
- Overall completion progress.
- A visually appealing progress indicator.

On smaller screens, rearrange the layout naturally instead of simply shrinking the desktop design.

## 3. Functionality

Implement the following using vanilla JavaScript:

1. Add new tasks.
2. Edit existing tasks.
3. Delete tasks.
4. Mark tasks as completed or pending.
5. Filter tasks:
   - All
   - Today
   - Upcoming
   - Completed
6. Search tasks by title.
7. Set task priority: Low, Medium, High.
8. Set an optional due date.
9. Persist tasks using localStorage.
10. Update task counts and progress dynamically.

Include useful empty states when there are no tasks.

## 4. Design Expectations

- Make the UI look like a real, thoughtfully designed product.
- Establish a clear visual hierarchy.
- Use consistent spacing, typography, colors, and component styles.
- Add smooth but subtle hover and interaction effects.
- Make completed tasks visually distinct.
- Ensure the application is responsive.
- Avoid excessive gradients, unnecessary animations, and generic dashboard styling.
- Do not sacrifice usability for visual effects.

## 5. Technical Requirements

Use only:
- HTML
- CSS
- Vanilla JavaScript

Create exactly these files:

- index.html
- style.css
- script.js

No React, frameworks, build tools, or unnecessary dependencies.

Keep the code clean, readable, and maintainable.

## 6. Execution Rules

- Inspect the existing local VS Code codebase before making changes.
- Create and modify files only inside Daily-Journal/.
- Never modify or delete files outside that folder.
- Keep the implementation straightforward. Do not overengineer.
- Make sure all UI controls have working functionality.
- Use lightweight checks to verify the generated files and JavaScript syntax.
- Avoid repeatedly reading files or making unnecessary LLM calls.
- Do not claim browser testing unless you actually performed it.

## 7. Final Report

When finished, report:
- Files created.
- Design decisions and visual metaphor used.
- Features implemented.
- Verification checks performed.
- Any functionality requiring manual browser testing.
`;
export const prompt7 = `
# Continue Building — Daily Journal To-Do Application

In the previous task, we started building a To-Do application called "Daily Journal" inside the Daily-Journal/ folder.

Continue working on that existing application. Do not start from scratch.

## 1. First Understand the Existing Work

- Inspect the existing Daily-Journal/ folder.
- Read the existing index.html, style.css, and script.js.
- Understand what has already been implemented.
- Identify incomplete features, bugs, missing functionality, and UI improvements.
- Preserve working code and existing design decisions.

## 2. Your Objective

Continue developing the Daily Journal application until it feels like a polished, complete product.

Focus on:
- Improving the Paper & Ink journal-inspired visual design.
- Ensuring the layout is consistent and responsive.
- Making task creation, editing, deletion, and completion work correctly.
- Ensuring Today, Upcoming, Completed, and All Tasks filters work correctly.
- Ensuring search, priorities, and due dates work correctly.
- Ensuring localStorage persistence works reliably.
- Keeping task counts and progress indicators synchronized.
- Improving empty states and user feedback.

## 3. Design Quality

The application should feel like a premium digital personal journal.

Pay attention to:
- Typography and visual hierarchy.
- Consistent spacing and alignment.
- Sidebar and main-content balance.
- Task item design and interactions.
- Responsive behavior on mobile.
- Subtle animations and hover states.

Avoid unnecessary redesign if the existing implementation is already good.

## 4. Technical Rules

- Use only HTML, CSS, and vanilla JavaScript.
- Work only inside Daily-Journal/.
- Do not recreate files unnecessarily.
- Do not introduce frameworks or unnecessary dependencies.
- Keep the code clean and maintainable.
- Preserve existing working functionality.
- Fix issues instead of adding duplicate implementations.

## 5. Verification

- Check that all three expected files exist.
- Run node --check on script.js.
- Verify important selectors and event handlers are consistent.
- Use lightweight checks.
- Do not repeatedly inspect unchanged files.
- Do not claim browser testing unless actually performed.

## 6. Final Report

Explain:
- What was already implemented.
- What you improved or fixed.
- Which features are now working.
- Which checks you performed.
- What still requires manual browser testing.

Important: This is a continuation task. Build upon the existing Daily Journal application rather than replacing it.
`;
