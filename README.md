# React Portfolio Website

A modern, responsive portfolio website built with React and Bootstrap, showcasing projects and skills.

## Features

- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Modern UI**: Clean and professional design with smooth animations
- **Interactive Components**: Dynamic skill bars, contact form with validation
- **Bootstrap Integration**: Utilizes React Bootstrap for consistent styling
- **Smooth Scrolling**: Navigation with smooth scroll effects
- **Contact Form**: Functional contact form with form validation

## Technologies Used

- React 18
- React Bootstrap
- Bootstrap 5
- HTML5
- CSS3
- JavaScript ES6+

## Getting Started

### Prerequisites

Make sure you have Node.js installed on your system. You can download it from [nodejs.org](https://nodejs.org/).

### Installation

1. Clone or download this repository
2. Navigate to the project directory:
   ```bash
   cd react-portfolio-new
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Start the development server:
   ```bash
   npm start
   ```

5. Open your browser and visit `http://localhost:3000`

## Project Structure

```
react-portfolio-new/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navbar.js
│   │   ├── Home.js
│   │   ├── About.js
│   │   ├── Projects.js
│   │   ├── Contact.js
│   │   └── Footer.js
│   ├── App.js
│   ├── App.css
│   └── index.js
├── package.json
└── README.md
```

## Customization

### Personal Information
Update the following files with your personal information:
- `src/components/Home.js` - Name, title, and introduction
- `src/components/About.js` - About section, skills, education, experience
- `src/components/Projects.js` - Your projects and their details
- `src/components/Contact.js` - Contact information
- `src/components/Footer.js` - Social media links

### Styling
- Modify `src/App.css` to change colors, fonts, and layout
- Update CSS custom properties in `:root` for consistent theming

### Adding New Sections
1. Create a new component in `src/components/`
2. Import and add it to `src/App.js`
3. Add corresponding navigation link in `src/components/Navbar.js`

## Building for Production

To create a production build:

```bash
npm run build
```

This creates a `build` folder with optimized files ready for deployment.

## Deployment

You can deploy this portfolio to various platforms:

### GitHub Pages
1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add to package.json scripts: `"deploy": "gh-pages -d build"`
3. Run: `npm run deploy`

### Netlify
1. Build the project: `npm run build`
2. Drag and drop the `build` folder to Netlify

### Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel` in the project directory
