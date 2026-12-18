# AppVersal Survey Campaign Builder

AppVersal is a responsive, client-side survey campaign builder. It lets campaign creators define survey questions, customize the respondent experience, and preview the result in an interactive mobile widget without requiring a backend or save action.

The application includes dynamic survey content, conditional navigation, visual styling controls, local media uploads, and a live preview that updates as the campaign is edited.

```text
Demo: https://drive.google.com/file/d/1fcvpBdd13ZD2hx9Xp0mE5rnvebBoYoD7/view?usp=sharing
Live Website: https://appversal-orpin.vercel.app/ 
```

## Tech stack

- React 19
- JavaScript with JSX
- Vite
- Tailwind CSS v4
- Tailwind Vite plugin
- React Context API and `useReducer`
- Lucide React icons
- Lottie Web for Lottie JSON previews
- Vitest and React Testing Library


## Features

- Create, edit, collapse, and remove survey questions
- Add, edit, and remove answer options while enforcing at least two options
- Configure additional comments per question
- Configure conditional question navigation
- Customize submit and thank-you page content
- Upload PNG, JPG, JPEG, GIF, and Lottie JSON media locally
- Preview uploaded images, GIFs, and Lottie animations in the mobile preview
- Customize appearance, typography, option layouts, selected/unselected states, comments, CTA buttons, cross buttons, and thank-you styling
- Interactive radio and checkbox answer selection
- Progress indication and question navigation
- Required-answer validation before continuing
- Functional preview close/reopen behavior
- Responsive desktop, tablet, and mobile layouts

## Live link

The project has not been deployed yet, so there is currently no live demo URL.

When deployed, add the URL here:

```text
Live demo: https://your-deployment-url.example
```

## Demo

To view the demo locally:

1. Start the development server with `npm run dev`.
2. Open the local URL printed by Vite, usually `http://localhost:5173`.
3. Use the Content tab to edit questions and answer options.
4. Use the Styling tab to customize the respondent experience.
5. Select answers in the mobile preview and continue through the survey.
6. Test conditional navigation, comments, thank-you content, and uploaded media.

## Getting started

### Requirements

- Node.js 18 or newer
- npm 9 or newer

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm run dev
```

Open the local URL shown in the terminal.

### Run tests

```bash
npm test
```

### Create a production build

```bash
npm run build
```

### Preview the production build locally

```bash
npm run preview
```

## Folder structure

```text
appversal/
├── public/
├── src/
│   ├── components/
│   │   ├── common/
│   │   │   ├── FormField.jsx
│   │   │   ├── Section.jsx
│   │   │   ├── Toggle.jsx
│   │   │   └── Toggle.test.jsx
│   │   ├── content/
│   │   │   ├── ContentEditor.jsx
│   │   │   ├── MediaUpload.jsx
│   │   │   ├── QuestionCard.jsx
│   │   │   └── ThankYouEditor.jsx
│   │   ├── layout/
│   │   │   ├── Header.jsx
│   │   │   └── Sidebar.jsx
│   │   ├── preview/
│   │   │   ├── LivePreview.jsx
│   │   │   └── LottiePreview.jsx
│   │   └── styling/
│   │       └── StylingEditor.jsx
│   ├── context/
│   │   ├── SurveyContext.jsx
│   │   └── SurveyContext.test.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── vitest.config.js
```

## Architecture

Survey configuration is managed centrally in `SurveyContext.jsx` with Context API and `useReducer`. Preview interaction state, such as the current question, selected answers, comments, and completion state, is kept locally inside `LivePreview.jsx` so editing configuration does not mix with respondent interaction state.

Tailwind utility classes provide the primary layout and component styling. `src/index.css` contains the Tailwind entrypoint, design tokens, and minimal global base styles.

## Deployment

The project is a standard Vite application and can be deployed to Vercel, Netlify, Render, or another static hosting provider.

For Vercel, use:

- Build command: `npm run build`
- Output directory: `dist`
- Install command: `npm install`
