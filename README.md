# Rupesh Portfolio

A modern, responsive portfolio website built with React.js showcasing my skills, projects, education, and achievements.

## Features

- 🎨 Modern and clean UI design
- 📱 Fully responsive layout
- ⚡ Fast and optimized with Vite
- 🎯 Smooth scrolling navigation
- 💼 Complete portfolio sections:
  - Hero section with introduction
  - About/Career Objective
  - Skills showcase
  - Projects portfolio
  - Education timeline
  - Certifications & Achievements
  - Contact information

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
portfolio/
├── src/
│   ├── assets/
│   │   └── profile-photo.png
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── Education.jsx
│   │   ├── Certifications.jsx
│   │   └── Contact.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
└── vite.config.js
```

## Customization

- Update your information in the respective component files
- Modify colors in `src/index.css` CSS variables
- Replace `assets/profile-photo.png` with your own photo
- Update social media links in `Contact.jsx`

## Technologies Used

- React.js
- Vite
- CSS3 (Custom properties, Grid, Flexbox)

## License

This project is open source and available under the MIT License.
