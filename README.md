
# Human Body Explorer

## Project Overview

Human Body Explorer is an interactive educational web application designed to help students explore human anatomy, understand how the human body works, and test their knowledge through interactive quizzes.

The application combines interactive anatomy illustrations, educational facts, an AI-powered anatomy assistant, real-time REST API integration, and client-side form validation.

The project was initially developed for the PED 379 Web Programming Midterm 2 assignment at SDU University and later extended with a secure backend and artificial intelligence functionality.

## Project Links

- Live Website: https://human-body-explorer.onrender.com
- GitHub Repository: https://github.com/zarinaa11/human-body-explorer
- Original Figma Design: https://www.figma.com/make/3i6fGk4LJuz9uAto3f47s2/Build-Human-Body-Explorer?t=aT7olwGeqPNpst8M-1

## Project Objectives

The main objectives of Human Body Explorer are:

- Make human anatomy easier to understand.
- Provide an interactive educational experience.
- Help students explore major human organs.
- Allow users to ask anatomy-related questions using artificial intelligence.
- Improve learning through interactive quizzes.
- Demonstrate frontend and backend integration.
- Implement secure REST API communication.
- Protect private API credentials using environment variables.

## Target Audience

The application is designed for:

- School students
- University students
- Teachers
- Beginner anatomy learners
- Anyone interested in understanding the human body

## Main Features

### 1. Home Section

The home section introduces users to the application and its educational purpose.

Features include:

- Interactive anatomy-themed design
- Animated organ illustrations
- Floating organ information cards
- Educational statistics
- Navigation buttons
- Responsive layout

Users can quickly navigate to the anatomy section, AI assistant, or interactive quiz.

### 2. Interactive Anatomy

The application allows users to explore six major human organs:

- Brain
- Heart
- Lungs
- Stomach
- Liver
- Kidneys

Features include:

- Six interactive anatomy hotspots
- Six clickable organ cards
- Dynamic organ illustrations
- Detailed organ descriptions
- Interesting anatomical facts
- Dynamic color changes
- Active organ highlighting
- Integration with Anatomy AI

When users select an organ, the application dynamically updates its description, illustration, and educational information.

Users can also select the Learn More link to prepare a related question for Anatomy AI.

### 3. Did You Know?

The application presents interesting educational facts about the human body.

Examples include:

- 206 bones in the adult human body
- Approximately 100,000 daily heartbeats
- Approximately 86 billion neurons in the human brain
- Skin as the largest organ of the human body

The facts are displayed using colorful educational cards and illustrations.

### 4. Anatomy AI Assistant

Anatomy AI is an artificial intelligence-powered educational assistant integrated into the website.

It allows users to ask questions about:

- Human anatomy
- Human organs
- Body systems
- Human physiology
- Biological functions
- Educational anatomy topics

The assistant supports three languages:

- English
- Kazakh
- Russian

Main features include:

- AI-powered question answering
- Real-time API communication
- Interactive chat interface
- Suggested questions
- Multilingual responses
- Formatted educational explanations
- Markdown-style headings
- Bold text
- Bullet points
- Numbered lists
- Chat message history within the current page
- Clear Chat functionality
- Loading indicators
- Input validation
- Error handling
- Responsive chat design

Example questions:

- How does the human heart work?
- What are the main parts of the brain?
- How do the lungs help us breathe?
- Why do humans need sleep?
- Адамның жүрегі қалай жұмыс істейді?
- Как работает пищеварительная система?

The AI assistant uses the Groq API with the openai/gpt-oss-20b model.

The model can be changed through an environment variable without modifying the application source code.

The assistant is configured with a custom system prompt that encourages clear, structured, student-friendly educational responses.

### 5. Interactive Anatomy Quiz

The quiz allows users to test their knowledge of human anatomy.

Quiz features include:

- 315 question variants
- Seven individual topic categories
- Three difficulty levels
- Selection of question count
- Interactive answer options
- Instant correct and incorrect answer feedback
- Progress tracking
- Automatic score calculation
- Percentage calculation
- Final results
- Restart functionality

Available question counts:

- 5 questions
- 10 questions
- 15 questions

Available difficulty levels:

- Easy
- Medium
- Hard

Available quiz categories:

- All Body Systems
- Human Organs
- Nervous System
- Circulatory System
- Respiratory System
- Digestive System
- Skeletal System
- Muscular System

All Body Systems is a combined quiz option covering the seven individual topic categories.

### 6. Client-Side Form Validation

The application includes custom JavaScript form validation.

#### Quiz Form Validation

- Required full name
- Valid name format
- Required topic selection
- Question count selection
- Difficulty level selection
- Custom error messages
- Success feedback

#### AI Question Validation

- Required question input
- Minimum length of 2 characters
- Maximum length of 1000 characters
- Whitespace removal
- Custom validation messages
- Prevention of duplicate requests while loading
- Dynamic input feedback

#### Newsletter Form Validation

- Required email address
- Valid email format
- Custom error messages
- Success messages

The newsletter is a demonstration feature.

No actual subscription emails are sent.

### 7. Responsive Web Design

The application supports:

- Desktop screens
- Tablet screens
- Mobile screens
- Responsive navigation
- Responsive card layouts
- Flexible grids
- Mobile-friendly forms
- Responsive AI chat interface

The original interface was designed using Figma.

PerfectPixel was used during the original development process to compare the implementation with the reference design and improve visual alignment.

The interface was subsequently extended to include the Anatomy AI section.

## Technologies Used

### Frontend

- Semantic HTML5
- CSS3
- Vanilla JavaScript ES6+
- CSS Grid
- Flexbox
- Media Queries
- CSS Variables
- CSS Animations

### JavaScript Concepts

- JavaScript Modules
- DOM Manipulation
- Event Listeners
- Functions
- Arrays
- Objects
- Conditional Statements
- Loops
- Async/Await
- Promises
- Fetch API
- JSON
- Regular Expressions
- Try/Catch/Finally

### Backend

- Node.js
- Express.js
- REST API
- Dotenv
- Express Rate Limit
- Environment Variables
- Server-side Validation
- HTTP Request Handling
- JSON Responses

### Artificial Intelligence

- Groq API
- GPT-OSS 20B
- System Prompt Engineering
- Multilingual AI Responses
- Educational AI Assistance

### Development Tools

- Visual Studio Code
- Git
- GitHub
- Figma
- PerfectPixel
- Chrome Developer Tools
- Windows PowerShell
- npm

### Deployment

- Render
- GitHub Repository Integration
- Automatic Deployment
- HTTPS

### AI-Assisted Development

- ChatGPT
- Figma AI

## Application Architecture

The application uses a client-server architecture.

    User
      |
      v
    Frontend
    HTML + CSS + Vanilla JavaScript
      |
      | POST /api/ask
      v
    Backend
    Node.js + Express.js
      |
      | Secure API Request
      v
    Groq AI API
      |
      | JSON Response
      v
    Backend
      |
      v
    Frontend AI Chat

The frontend communicates with the backend using the Fetch API.

The backend communicates with Groq using a private API key stored in environment variables.

The API key is never intentionally exposed to frontend JavaScript.

## Project Structure

    human-body-explorer/
    |
    |-- assets/
    |   |-- images/
    |       |-- anatomy-character.png
    |       |-- organs-sheet.png
    |       |-- favicon.png
    |
    |-- js/
    |   |-- anatomy.js
    |   |-- ai.js
    |   |-- api.js
    |   |-- data.js
    |   |-- newsletter.js
    |   |-- quiz.js
    |   |-- systems.js
    |   |-- validation.js
    |
    |-- index.html
    |-- styles.css
    |-- app.js
    |-- server.js
    |-- package.json
    |-- package-lock.json
    |-- .env.example
    |-- .gitignore
    |-- README.md
    |-- AGENTS.md
    |
    |-- .env (local private file)
    |-- node_modules/ (local dependencies)

The .env file and node_modules directory are excluded from Git version control.

The original api.js and systems.js files may remain in the repository as legacy modules from earlier project versions.

They are no longer initialized by the current application.

## File Responsibilities

### index.html

Contains the semantic HTML structure of the application.

Includes:

- Header and navigation
- Home section
- Interactive anatomy section
- Educational facts section
- Anatomy AI section
- Interactive quiz section
- Footer
- Newsletter form

### styles.css

Contains the visual design of the application.

Includes:

- Color palette
- Typography
- Layouts
- Cards
- Buttons
- Animations
- Responsive design
- Form styling
- AI chat styling
- AI message formatting
- Loading state styling
- Custom scrollbar styling

### app.js

Main JavaScript entry point.

Responsibilities:

- Import JavaScript modules
- Initialize application functionality
- Initialize interactive anatomy
- Initialize Anatomy AI
- Initialize quiz
- Initialize validation
- Initialize newsletter
- Handle mobile navigation

### anatomy.js

Handles:

- Organ card generation
- Interactive hotspots
- Organ selection
- Dynamic organ information
- Active card highlighting
- Organ illustration updates

### ai.js

Handles the frontend functionality of Anatomy AI.

Responsibilities:

- AI form submission
- Client-side question validation
- Asynchronous backend requests
- JSON response processing
- Chat message generation
- AI response formatting
- Loading state management
- Error handling
- Suggested questions
- Clear Chat functionality
- Anatomy section integration
- Footer topic integration

AI-generated content is formatted using JavaScript DOM methods instead of directly inserting untrusted HTML.

### data.js

Contains educational information used by the application.

Includes:

- Organ names
- Organ descriptions
- Organ facts
- Educational anatomy data
- Visual color configurations
- Legacy body system information

### quiz.js

Handles:

- Quiz question variants
- Topic selection
- Difficulty selection
- Question count
- Question generation
- Answer checking
- Progress tracking
- Score calculation
- Final results
- Quiz restart

### validation.js

Handles client-side quiz form validation and custom feedback.

Responsibilities:

- Validate required fields
- Validate the player's name
- Validate topic selection
- Validate question count
- Validate difficulty selection
- Display validation errors
- Start the quiz after successful validation

### newsletter.js

Handles:

- Newsletter email validation
- Custom validation messages
- Demonstration subscription feedback
- Footer interactions

### server.js

Contains the backend server of the application.

Responsibilities:

- Initialize the Express server
- Load environment variables
- Serve frontend files
- Receive AI questions
- Validate incoming requests
- Communicate with the Groq API
- Apply the educational system prompt
- Process AI-generated responses
- Return JSON responses
- Handle API errors
- Apply request rate limiting
- Support deployment on Render

### package.json

Contains:

- Project metadata
- Backend dependencies
- npm project configuration

### package-lock.json

Stores exact dependency versions for consistent installation across different environments.

### .env

Stores private local environment variables.

Includes:

- GROQ_API_KEY
- GROQ_MODEL
- PORT

This file must not be uploaded to GitHub.

### .env.example

Provides an example of the required environment configuration.

It contains variable names without a real private API key.

### .gitignore

Prevents private and unnecessary files from being tracked by Git.

Includes:

- .env
- .env.local
- node_modules/

### AGENTS.md

Contains project-specific development instructions, coding rules, security requirements, AI usage rules, and testing guidelines.

### api.js

Legacy module used by the original Wikipedia encyclopedia feature.

The current version uses ai.js and server.js for AI integration.

### systems.js

Legacy module used by the original interactive Body Systems section.

The separate Body Systems section was removed during the website redesign.

Body system topics remain available in the anatomy quiz.

## REST API Integration

The application uses the Groq API to provide AI-generated educational anatomy explanations.

### Frontend API Endpoint

    POST /api/ask

Example request:

    {
        "question": "How does the heart work?"
    }

Example response:

    {
        "answer": "The heart is a muscular organ that pumps blood throughout the body."
    }

### External API Endpoint

    https://api.groq.com/openai/v1/chat/completions

### API Configuration

- Provider: Groq
- Default model: openai/gpt-oss-20b
- Request method: POST
- Data format: JSON
- Authentication: Bearer API key
- Communication: HTTPS

### API Workflow

1. The user enters an anatomy-related question.
2. JavaScript validates the question.
3. The frontend displays the user's message.
4. A loading indicator is displayed.
5. The frontend sends a POST request to /api/ask.
6. The backend validates the incoming question.
7. The backend applies request rate limiting.
8. The backend prepares the AI request.
9. The private API key is read from environment variables.
10. The backend sends a request to Groq.
11. Groq generates an educational response.
12. The backend receives and processes the JSON response.
13. The answer is returned to the frontend.
14. JavaScript formats and displays the response.
15. Loading and error states are handled.

### API States

The application handles the following API states:

- Loading state
- Success state
- Empty response state
- Error state
- Invalid input state
- Rate limit state

If an API request fails, the application displays an error message and allows the user to try again.

An internet connection and a valid Groq API key are required for live AI functionality.

## AI System Prompt

The backend uses a custom system prompt to define the AI assistant's behavior.

The assistant is instructed to:

- Focus on anatomy and physiology.
- Use clear and understandable language.
- Respond in the language of the user's question.
- Support English, Kazakh, and Russian.
- Explain difficult concepts step by step.
- Organize responses using headings and lists.
- Highlight important educational terms.
- Provide interesting facts when appropriate.
- Avoid unnecessary repetition.
- Acknowledge uncertainty.
- Avoid medical diagnosis and treatment recommendations.
- Redirect unrelated questions to anatomy topics.

The system prompt guides the assistant's behavior but does not guarantee that every generated answer is accurate.

## AI Response Formatting

The application implements custom Markdown-style response formatting using Vanilla JavaScript.

Supported formatting includes:

- Headings
- Bold text
- Bullet lists
- Numbered lists
- Paragraphs
- Horizontal dividers

The application uses:

- document.createElement()
- textContent
- appendChild()
- Regular expressions

AI-generated text is converted into safe DOM elements.

The application does not directly execute AI-generated HTML or JavaScript.

## Rate Limiting

The backend uses the express-rate-limit package to reduce excessive API requests.

Configuration:

- Time window: 60 seconds
- Maximum requests: 20
- Scope: Shared across all users of the AI endpoint
- Restricted endpoint: /api/ask

If the configured limit is exceeded, the backend returns HTTP status 429.

This protects the application against excessive short-term API usage and helps manage the Groq API quota.

The current rate limiting configuration is intended for a small educational project and is not a complete production security solution.

## Installation and Local Setup

### Requirements

- Node.js 20 or newer
- npm
- Git
- Visual Studio Code
- A modern web browser
- Internet connection
- A valid Groq API key

### Step 1. Clone the Repository

    git clone https://github.com/zarinaa11/human-body-explorer.git

### Step 2. Open the Project

    cd human-body-explorer

Open the project folder in Visual Studio Code.

### Step 3. Install Dependencies

    npm ci

If Windows PowerShell blocks npm.ps1, use:

    npm.cmd ci

### Step 4. Configure Environment Variables

Create a local .env file based on .env.example.

For Windows PowerShell:

    Copy-Item .env.example .env

Add the following configuration:

    GROQ_API_KEY=your_actual_api_key
    GROQ_MODEL=openai/gpt-oss-20b
    PORT=3000

A Groq API key can be obtained from:

https://console.groq.com/keys

Never commit or publicly share the real API key.

### Step 5. Start the Backend Server

    node server.js

The server will start using the configured port.

### Step 6. Open the Application

Open the following address in your browser:

    http://localhost:3000

The frontend and backend are served through the same Express server.

Live Server is not sufficient for the current AI functionality because it does not execute the Node.js backend.

### Step 7. Test Anatomy AI

Enter a sample question:

    How does the human heart work?

The AI assistant should return an educational explanation if the API key and internet connection are valid.

## Deployment

The current full-stack application is deployed using Render.

### Deployment Configuration

- Hosting Platform: Render
- Service Type: Web Service
- Runtime: Node.js
- Repository: zarinaa11/human-body-explorer
- Branch: main
- Build Command: npm ci
- Start Command: node server.js
- Instance Type: Free
- HTTPS: Enabled
- Auto-Deploy: Enabled

### Render Environment Variables

The following variables are configured through the Render dashboard:

    GROQ_API_KEY
    GROQ_MODEL

The private API key is stored in Render Environment Variables rather than in the public GitHub repository.

Render provides the PORT environment variable automatically.

The backend listens on 0.0.0.0 to accept incoming network requests.

### Live Website

https://human-body-explorer.onrender.com

The Render deployment serves both the frontend and backend.

GitHub is used for source code storage and version control.

The original GitHub Pages deployment cannot execute the Node.js backend.

### Free Hosting Limitations

The application uses a free Render instance.

The service may become inactive when it is not used.

The first request after a period of inactivity may take longer while the server starts again.

AI functionality is also subject to Groq API availability and usage limits.

## Accessibility

The application includes accessibility features such as:

- Semantic HTML elements
- Alternative image descriptions
- Explicit form labels
- Accessible buttons
- ARIA labels
- ARIA live regions
- Visible keyboard focus
- Keyboard-accessible controls
- Reduced motion support in the existing interface
- Accessible form validation feedback

## Security and Privacy

The application uses the following security practices:

- Private API credentials are stored in environment variables.
- The .env file is excluded from Git.
- The public .env.example file contains no real API key.
- The frontend does not directly access the private Groq API key.
- AI requests are processed by the backend.
- Client-side input validation is implemented.
- Server-side input validation is implemented.
- Request body size is limited.
- AI request rate limiting is implemented.
- AI response text is rendered using safe DOM methods.
- External API requests use HTTPS.
- The server does not intentionally serve private configuration files.
- No user account is required.
- No passwords are collected.
- Newsletter functionality is a demonstration.

User questions submitted to Anatomy AI are sent to Groq for response generation.

Users should not submit personal medical records, passwords, private information, or other sensitive personal data.

The application does not include a persistent chat database.

## Testing

The following areas are included in the manual testing checklist.

### Interactive Anatomy

- Organ card visibility
- Hotspot selection
- Dynamic organ information
- Active card highlighting
- Learn More link integration

### Anatomy AI

- Valid anatomy questions
- English responses
- Kazakh responses
- Russian responses
- Empty input validation
- Minimum input length
- Maximum input length
- Loading indicator
- Successful API response
- Empty AI response handling
- API error handling
- Suggested questions
- Clear Chat functionality
- Formatted headings
- Bold text
- Bullet lists
- Numbered lists

### Backend

- Express server startup
- Environment variable loading
- API authentication
- POST request handling
- JSON response processing
- Server-side input validation
- Rate limiting
- API timeout handling
- Error response handling
- Render deployment

### Quiz

- Five-question quiz
- Ten-question quiz
- Fifteen-question quiz
- Difficulty selection
- Topic selection
- Correct answer feedback
- Incorrect answer feedback
- Progress indicator
- Final score
- Percentage calculation
- Quiz restart

### Form Validation

- Empty required fields
- Invalid input
- Valid input
- Custom error messages
- Success feedback

### Responsive Design

- Desktop layout
- Tablet layout
- Mobile layout
- Mobile navigation
- Responsive AI chat

### Deployment Testing

- Website availability
- Image loading
- CSS loading
- JavaScript functionality
- Online AI communication
- Online quiz functionality
- Environment variable configuration

The AI assistant was manually tested locally and on the Render deployment.

The rate limiting update was tested locally during development.

The complete checklist should be repeated after the final deployment.

## Git and GitHub Workflow

Git and GitHub are used for version control and team collaboration.

The development workflow includes:

- Incremental source code updates
- Meaningful commit messages
- Repository synchronization
- Merge conflict resolution
- Project documentation
- Automatic deployment through Render

Example commit messages:

- Redesign website and integrate Anatomy AI with secure backend
- Fix Render port binding
- Add rate limiting to protect Anatomy AI API

Changes are committed to the repository and pushed to the main branch.

Render automatically deploys new changes when Auto-Deploy is enabled.

## Team Members and Responsibilities

### Kyrgyzbay Zarina — 240116052

Role: UI/UX Designer, Frontend Developer & Project Leader

Primary responsible files:

- styles.css
- app.js
- README.md

Responsibilities:

- Figma UI/UX design
- CSS styling and animations
- PerfectPixel alignment
- Responsive web design
- JavaScript module integration
- Project documentation
- GitHub repository management
- Deployment coordination

### Batyrkhanuly Bekzhan — 240116071

Role: HTML & Interactive Anatomy Developer

Primary responsible files:

- index.html
- js/anatomy.js
- js/data.js
- js/systems.js (original version)

Responsibilities:

- Semantic HTML5 structure
- Interactive anatomy hotspots
- Dynamic organ cards
- Educational anatomy content
- Interactive component testing
- Original Body Systems implementation

### Baysalbayev Nurtolgan — 240116057

Role: API & JavaScript Developer

Primary responsible files:

- js/api.js (original version)
- js/quiz.js
- js/validation.js
- js/newsletter.js
- AGENTS.md

Responsibilities:

- Original Wikipedia REST API integration
- Asynchronous API requests
- JSON data processing
- Quiz functionality
- Score calculation
- Client-side form validation
- Newsletter validation
- Error handling
- Development guidelines

### Extended Project Components

The updated version also includes:

- Anatomy AI frontend module
- Node.js backend
- Groq API integration
- Environment variable configuration
- Rate limiting
- Render deployment

The team is responsible for reviewing and understanding the complete application, including the newly added components.

Individual contributions should be reflected accurately in the GitHub commit history.

## AI Usage Disclosure

AI-assisted tools were used during project development.

### ChatGPT

Used for:

- Coding assistance
- JavaScript explanations
- Debugging
- Backend integration assistance
- AI response formatting
- Deployment troubleshooting
- Project documentation

### Figma AI

Used for:

- UI/UX design assistance
- Visual prototyping
- Design exploration

### GitHub Copilot

GitHub Copilot was installed and tested, but technical issues prevented its successful use.

### Groq AI

Groq AI is integrated into the application as a functional educational feature.

Its purpose is to generate anatomy-related explanations for website users.

The team is responsible for reviewing, testing, understanding, and explaining the final implementation.

## Current Limitations

- AI-generated answers may contain inaccuracies.
- AI functionality requires internet access.
- API usage is subject to Groq limits.
- The free Render server may have a delayed startup.
- The current chat history is not permanently stored.
- Each AI request is processed independently.
- The assistant does not provide persistent conversation memory.
- The Markdown formatter supports basic formatting rather than the complete Markdown specification.
- Newsletter functionality is a demonstration.
- The rate limiter uses a shared request limit across users.

## Future Improvements

Possible future improvements include:

- Conversation memory
- Persistent chat history
- AI response copy functionality
- Additional anatomy illustrations
- More educational topics
- Improved AI response formatting
- Additional quiz questions
- Improved accessibility
- Advanced request protection

## Educational Disclaimer

Human Body Explorer is intended for educational purposes only.

The application does not provide professional medical advice, diagnosis, or treatment.

AI-generated information may contain mistakes and should be checked against reliable educational and medical sources.

Users should consult qualified healthcare professionals for personal medical concerns.

## References

- Groq: https://groq.com/
- Groq Documentation: https://console.groq.com/docs
- Node.js: https://nodejs.org/
- Express.js: https://expressjs.com/
- Express Rate Limit: https://express-rate-limit.mintlify.app/
- Render Documentation: https://render.com/docs
- MDN Web Docs: https://developer.mozilla.org/
- GitHub: https://github.com/
- Figma: https://www.figma.com/
- Google Fonts: https://fonts.google.com/

## Course Information

- University: SDU University
- Course: PED 379 — Web Programming
- Original Assignment: Midterm 2 Project
- Section: 05
- Academic Year: 2026–2027
- Project Name: Human Body Explorer

## Project Status

The application includes interactive anatomy, educational facts, an interactive quiz, client-side validation, AI-powered educational assistance, secure backend API integration, and online deployment through Render.

Developed with curiosity and a passion for interactive learning.
