
# AGENTS.md

## Project Information

Project Name: Human Body Explorer
Course: PED 379 — Web Programming
Original Assignment: Midterm 2 Project
University: SDU University
Section: 05
Academic Year: 2026–2027

## Project Purpose

Human Body Explorer is an interactive educational web application that helps students learn about human anatomy, human organs, body systems, and physiology through interactive content, artificial intelligence, and quizzes.

The application combines frontend development, backend development, REST API integration, client-side validation, and secure environment variable management.

The application must remain educational, accessible, responsive, and easy to use.

## Project Links

- Live Website: https://human-body-explorer.onrender.com
- GitHub Repository: https://github.com/zarinaa11/human-body-explorer
- Original Figma Design: https://www.figma.com/make/3i6fGk4LJuz9uAto3f47s2/Build-Human-Body-Explorer?t=aT7olwGeqPNpst8M-1

## Technology Requirements

### Frontend

- Use semantic HTML5.
- Use external CSS3 stylesheets.
- Use Vanilla JavaScript ES6+.
- Use JavaScript modules.
- Use CSS Grid and Flexbox.
- Use CSS variables for consistent styling.
- Use media queries for responsive layouts.
- Use Fetch API for asynchronous requests.
- Use async/await and try/catch/finally.
- Do not use Tailwind CSS or Bootstrap.
- Do not introduce additional frontend frameworks without instructor approval.

### Backend

- Use Node.js.
- Use Express.js.
- Use Dotenv for environment variables.
- Use express-rate-limit for request limiting.
- Use JSON for API communication.
- Use server-side input validation.
- Use secure REST API endpoints.
- Keep backend functionality separate from frontend functionality.
- Do not introduce unnecessary dependencies.
- Keep package.json and package-lock.json synchronized.
- Obtain instructor approval for additional technologies when required.

## Design Requirements

- Preserve the existing visual identity.
- Maintain consistency with the original Figma design where applicable.
- Preserve the existing pastel color palette.
- Use Nunito and Poppins fonts.
- Maintain consistent spacing and typography.
- Support desktop, tablet, and mobile screens.
- Preserve existing anatomy illustrations and assets.
- Preserve working animations.
- Do not modify working layouts unnecessarily.
- Maintain visual alignment with the updated interface.
- Keep the Anatomy AI interface consistent with the overall website design.
- Ensure that AI responses are readable and visually organized.
- Use PerfectPixel when comparing layouts with the appropriate design reference.

## Application Sections

The current application contains:

1. Navigation
2. Home
3. Explore Your Body
4. Did You Know?
5. Anatomy AI Assistant
6. Interactive Quiz
7. Footer and Newsletter

The original standalone Body Systems section and Wikipedia Encyclopedia were removed during the redesign.

Do not restore these sections without team approval.

Body system topics must remain available in the interactive quiz.

## Project Architecture

### Main Files

- index.html: Semantic HTML structure.
- styles.css: Visual design, animations, responsive layouts, and AI chat styling.
- app.js: Main frontend application initialization.
- server.js: Express backend and Groq API integration.
- package.json: Project configuration and dependencies.
- package-lock.json: Exact dependency versions.
- README.md: Project documentation.
- AGENTS.md: Development instructions and project rules.
- .gitignore: Files excluded from version control.
- .env.example: Public environment configuration example.
- .env: Private local environment configuration.

### JavaScript Modules

- js/anatomy.js: Interactive organs, hotspots, and organ details.
- js/ai.js: Anatomy AI chat functionality and response formatting.
- js/data.js: Educational anatomy information.
- js/quiz.js: Quiz questions, logic, progress, and scoring.
- js/validation.js: Client-side quiz form validation.
- js/newsletter.js: Newsletter validation and related interactions.

### Legacy Modules

- js/api.js: Original Wikipedia API integration.
- js/systems.js: Original standalone Body Systems functionality.

Legacy modules may remain in the repository.

Do not initialize legacy modules in the current application unless their functionality is intentionally restored and tested.

Do not remove shared educational data required by the quiz.

## JavaScript Rules

- Use meaningful variable and function names.
- Use const and let instead of var.
- Use addEventListener for event handling.
- Avoid inline JavaScript event handlers.
- Keep JavaScript functionality modular.
- Avoid unnecessary global variables.
- Preserve existing HTML IDs and class names.
- Do not duplicate event listeners.
- Use optional chaining where appropriate.
- Validate DOM elements before accessing them.
- Use textContent for external API text.
- Use document.createElement for dynamic content.
- Handle errors gracefully.
- Use async/await for asynchronous operations.
- Add clear comments for important functions.
- Avoid unnecessary code duplication.
- Do not introduce unnecessary complexity.
- Preserve working functionality when refactoring.

## Backend Requirements

The server.js file is responsible for:

- Initializing the Express server.
- Loading environment variables.
- Serving approved frontend files and assets.
- Receiving AI requests.
- Validating incoming questions.
- Applying request rate limiting.
- Communicating with Groq.
- Processing JSON responses.
- Returning educational AI answers.
- Handling API errors.
- Supporting local and online deployment.

The backend must not expose private configuration files.

Do not serve the entire project root as an unrestricted public directory.

Use explicit frontend routes and approved static asset directories.

The server must use process.env.PORT when provided by the hosting platform.

The deployed server must listen on 0.0.0.0.

## REST API Requirements

Use the Groq API for AI-powered educational explanations.

Frontend endpoint:

    POST /api/ask

External API endpoint:

    https://api.groq.com/openai/v1/chat/completions

Default AI model:

    openai/gpt-oss-20b

The model must be configurable through GROQ_MODEL.

### API Request Rules

- Use the POST request method.
- Send and receive JSON.
- Validate incoming questions.
- Use asynchronous API requests.
- Keep authentication on the backend.
- Read the API key from environment variables.
- Use HTTPS for external API communication.
- Handle unsuccessful HTTP responses.
- Handle empty AI responses.
- Handle network errors.
- Handle API timeouts.
- Handle rate limit responses.
- Do not expose private API credentials or internal error details to users.

### API States

The frontend must support:

- Loading state.
- Success state.
- Empty response handling.
- Error state.
- Invalid input feedback.
- Rate limit error handling.

Prevent duplicate submissions while an AI request is being processed.

Restore the input and button states when a request finishes.

## Anatomy AI Requirements

Anatomy AI must focus on educational topics related to:

- Human anatomy.
- Human organs.
- Body systems.
- Human physiology.
- Biological functions.
- General anatomy-related educational questions.

The assistant should support:

- English.
- Kazakh.
- Russian.

### Chat Functionality

Preserve the following features:

- Interactive chat interface.
- User messages.
- AI-generated responses.
- Suggested questions.
- Clear Chat functionality.
- Loading indicators.
- Custom validation messages.
- Error feedback.
- Automatic chat scrolling.
- Integration with organ information.
- Integration with footer topic links.
- Responsive chat design.

The current chat history exists only within the open page.

Each AI request is processed independently.

Do not claim that the assistant supports persistent conversation memory unless that functionality is implemented and tested.

## AI Response Requirements

The system prompt should encourage the AI assistant to:

- Respond in the language of the user's question.
- Use clear and student-friendly language.
- Provide accurate educational explanations.
- Explain difficult topics step by step.
- Use short paragraphs.
- Use descriptive headings.
- Highlight important terminology.
- Use bullet points and numbered lists.
- Include relevant interesting facts when appropriate.
- Avoid unnecessary repetition.
- Acknowledge uncertainty.
- Redirect unrelated questions to anatomy topics.
- Avoid medical diagnosis and treatment recommendations.

The system prompt guides model behavior but does not guarantee factual accuracy.

## AI Response Formatting

Preserve the custom Markdown-style response formatter in js/ai.js.

Supported formatting includes:

- Headings.
- Bold text.
- Bullet lists.
- Numbered lists.
- Paragraphs.
- Horizontal dividers.

Use safe DOM methods:

- document.createElement()
- document.createTextNode()
- textContent
- appendChild()
- append()

Do not directly insert AI-generated content using innerHTML.

Do not execute AI-generated JavaScript or HTML.

Do not introduce a new Markdown library without reviewing its security and compatibility.

## Environment Variable Requirements

Private API credentials must be stored in environment variables.

The local .env file contains:

    GROQ_API_KEY=your_actual_api_key
    GROQ_MODEL=openai/gpt-oss-20b
    PORT=3000

The public .env.example file contains:

    GROQ_API_KEY=
    GROQ_MODEL=openai/gpt-oss-20b
    PORT=3000

Rules:

- Never include an actual API key in .env.example.
- Never expose API keys in frontend JavaScript.
- Never upload .env to GitHub.
- Never print API keys in console logs.
- Never include API keys in documentation or screenshots.
- Never share API keys in public messages.
- Use Render Environment Variables for production deployment.
- Rotate exposed API credentials immediately.

## Rate Limiting Requirements

Use express-rate-limit to reduce excessive AI requests.

Current configuration:

- Time window: 60 seconds.
- Maximum requests: 20.
- Scope: Shared across all users of the AI endpoint.
- Protected endpoint: /api/ask.
- Rate limit status code: 429.

Rate limiting must remain enabled in the deployed application.

Do not remove or increase the request limit without reviewing API usage and security requirements.

The current shared limiter is intended for a small educational application.

It does not provide complete production-level security or individual user quotas.

## Form Validation Requirements

### General Rules

- Validate all required fields.
- Use preventDefault to control form submission.
- Display custom error messages.
- Display success feedback when appropriate.
- Prevent invalid requests.
- Do not collect unnecessary personal information.
- Use accessible validation feedback.

### Quiz Form

- Validate the student's full name.
- Validate the name format.
- Validate topic selection.
- Validate question count.
- Validate difficulty selection.
- Start the quiz only after successful validation.

### Anatomy AI Form

- Reject empty questions.
- Remove unnecessary whitespace.
- Require at least 2 characters on the frontend.
- Allow a maximum of 1000 characters.
- Validate questions again on the backend.
- Disable duplicate submissions while loading.
- Display loading and error messages.
- Restore the input after failed requests.

### Newsletter Form

- Require an email address.
- Validate the email format.
- Display custom error messages.
- Display demonstration success feedback.
- Do not send actual newsletter emails.
- Do not introduce email storage without team approval.

## Quiz Requirements

- Preserve all 315 existing quiz question variants.
- Support 5, 10, and 15 questions.
- Support Easy, Medium, and Hard difficulty levels.
- Support all seven individual quiz topic categories.
- Preserve the combined All Body Systems option.
- Prevent duplicate answers to the same question.
- Display correct and incorrect answer feedback.
- Update the quiz progress indicator.
- Calculate final scores accurately.
- Calculate percentages accurately.
- Display the final result.
- Allow users to restart the quiz.
- Preserve existing question data.

## Accessibility Requirements

- Provide alternative text for meaningful images.
- Use explicit labels for form inputs.
- Use accessible button elements.
- Maintain visible keyboard focus.
- Use aria-label where necessary.
- Use aria-live for dynamic status messages.
- Use accessible status and error messages.
- Support keyboard navigation.
- Respect reduced motion preferences.
- Maintain readable text sizes.
- Preserve sufficient color contrast.
- Ensure that the AI chat is usable on mobile devices.

## Security and Privacy Requirements

- Never commit passwords or private credentials.
- Never expose secret API keys.
- Never commit private .env files.
- Do not execute untrusted API content.
- Render external text safely.
- Use secure HTTPS API endpoints.
- Validate user input on the frontend and backend.
- Limit incoming request body size.
- Preserve API rate limiting.
- Avoid unnecessary collection of user data.
- Do not expose sensitive server information.
- Do not expose internal stack traces to website users.
- Do not request personal medical records.
- Do not request passwords or sensitive personal information.
- Do not introduce persistent chat storage without team approval.

User questions submitted through Anatomy AI are sent to Groq for response generation.

Users should be informed that AI responses may contain inaccuracies.

The .gitignore file must exclude:

    .env
    .env.local
    node_modules/

Additional private environment files must also be excluded.

## Local Development Requirements

Use Node.js 20 or newer.

Install dependencies using:

    npm ci

If PowerShell blocks npm.ps1, use:

    npm.cmd ci

Create a local .env file based on .env.example.

Start the application using:

    node server.js

Open the application at:

    http://localhost:3000

Live Server alone is not sufficient for Anatomy AI functionality because it does not execute the Node.js backend.

The frontend and backend should communicate through the same Express server.

## Deployment Requirements

Use Render for the current full-stack application.

Deployment configuration:

- Service Type: Web Service.
- Runtime: Node.js.
- Repository: zarinaa11/human-body-explorer.
- Branch: main.
- Build Command: npm ci.
- Start Command: node server.js.
- HTTPS: Enabled.

Configure private credentials through Render Environment Variables.

Required production variable:

    GROQ_API_KEY

Configurable model variable:

    GROQ_MODEL

Use the PORT value provided by Render.

The server must listen on:

    0.0.0.0

Do not upload private .env files to configure production deployment.

Review deployment logs after backend changes.

Verify that the deployed frontend and backend communicate successfully.

The original GitHub Pages deployment must not be treated as the full-stack production website.

## Git and GitHub Rules

- Use meaningful commit messages.
- Make incremental commits for completed tasks.
- Preserve the contribution history of each team member.
- Review changes before committing.
- Do not commit unnecessary temporary files.
- Do not commit node_modules.
- Do not commit private environment files.
- Keep README.md updated.
- Keep AGENTS.md updated.
- Do not rewrite team contribution history.
- Do not fabricate individual contributions.
- Resolve merge conflicts carefully.
- Preserve relevant changes made by other team members.
- Do not use force push on the shared main branch without explicit team approval.

Before committing, review:

    git status
    git diff
    git diff --staged

Synchronize changes when necessary using:

    git pull --rebase origin main

If a conflict occurs, resolve it before continuing the rebase.

Do not blindly accept all incoming or current changes.

Review and test the combined code.

## Testing Requirements

Before completing a change, verify the relevant functionality.

### Interactive Anatomy

- All six organ cards are displayed.
- All six anatomy hotspots work.
- Organ selection works.
- Dynamic organ information is displayed.
- Active organ highlighting works.
- Learn More links prepare related AI questions.

### Anatomy AI

- Valid questions return responses.
- English questions are supported.
- Kazakh questions are supported.
- Russian questions are supported.
- Suggested questions work.
- Empty questions are rejected.
- Input length validation works.
- Loading indicators work.
- Duplicate submissions are prevented.
- AI responses are displayed correctly.
- Headings and bold text are formatted correctly.
- Bullet and numbered lists are formatted correctly.
- Clear Chat works.
- API errors are handled.
- Footer topic links work.

### Backend

- The Express server starts successfully.
- Environment variables are loaded.
- Missing API keys are handled.
- POST /api/ask accepts valid requests.
- Invalid questions are rejected.
- JSON responses are returned.
- Empty AI responses are handled.
- Network errors and timeouts are handled.
- Rate limiting remains active.
- Private files are not publicly accessible.

Do not deliberately exhaust the live Groq API quota during testing.

Use controlled local tests or mocked API responses when testing rate limits.

### Quiz

- Five-question quizzes work.
- Ten-question quizzes work.
- Fifteen-question quizzes work.
- Topic selection works.
- Difficulty selection works.
- Correct answer feedback works.
- Incorrect answer feedback works.
- Progress updates correctly.
- Scores and percentages are accurate.
- Quiz restart works.

### Forms

- Empty required fields are rejected.
- Invalid inputs display appropriate errors.
- Valid inputs are accepted.
- Newsletter validation works.
- Success feedback is displayed when appropriate.

### Responsive Design

- Desktop layout works.
- Tablet layout works.
- Mobile layout works.
- Mobile navigation works.
- AI chat remains readable.
- Forms remain accessible.
- Images remain correctly positioned.
- Existing animations remain functional.

### Deployment

- Render deployment completes successfully.
- The live website opens correctly.
- CSS and JavaScript files load.
- Images load correctly.
- Online AI requests work.
- Online quiz functionality works.
- No private API keys are exposed.
- No unexpected browser console errors occur.

Report tests that could not be performed.

Do not claim that untested functionality has passed.

## AI Usage Rules

AI tools may assist with:

- Planning and brainstorming.
- Code suggestions and explanations.
- Debugging.
- Refactoring.
- Design improvements.
- Backend integration assistance.
- API integration assistance.
- Test case preparation.
- Deployment troubleshooting.
- Documentation.

All AI-generated code must be reviewed and understood by the team.

AI tools must not replace independent problem-solving or individual learning.

Students must be able to explain the implementation during the individual oral defense.

Do not introduce unnecessary complexity or technologies outside the course requirements.

Follow instructor requirements regarding approved AI tools and technologies.

Document actual AI assistance in README.md.

Distinguish between AI-assisted development tools and the Groq AI feature used by website users.

## Educational Content Requirements

The application is intended for educational purposes only.

Medical information must not be presented as professional diagnosis or treatment.

AI-generated information may contain mistakes.

Do not guarantee that AI-generated information is medically accurate.

Do not provide personalized medical diagnoses.

Encourage users to consult qualified healthcare professionals for personal medical concerns.

Preserve educational disclaimers.

Provide appropriate attribution when external educational content or assets are used.

## Documentation Requirements

Keep README.md consistent with the actual implementation.

Update documentation when changing:

- Application features.
- API providers.
- AI models.
- Backend architecture.
- Environment variables.
- Installation commands.
- Dependencies.
- Security configuration.
- Deployment configuration.
- Project links.
- Team responsibilities.
- Known limitations.

Preserve accurate team member information and contribution records.

Do not describe planned functionality as completed functionality.

## Final Rule

Do not break existing working functionality.

Preserve the project design, course requirements, educational purpose, security, accessibility, and maintainability when making any changes.

Review and test modifications before completing a task.

Keep the application understandable for all team members and suitable for individual technical defense.
