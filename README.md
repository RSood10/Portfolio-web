# Portfolio Frontend

A modern, responsive portfolio website built with React, Vite, and Tailwind CSS.

## Features

- **Responsive Design**: Works perfectly on all devices
- **Modern UI**: Clean and professional design with Tailwind CSS
- **Smooth Navigation**: Single-page application with smooth scrolling
- **Interactive Components**: Contact form, project filtering, skill bars
- **SEO Optimized**: Proper meta tags and semantic HTML
- **Fast Performance**: Built with Vite for optimal loading speeds

## Sections

- **Hero**: Eye-catching introduction with call-to-action buttons
- **About**: Personal information and experience highlights
- **Projects**: Showcase of work with filtering capabilities
- **Skills**: Technical skills with progress bars
- **Contact**: Contact form and social links

## Technologies Used

- **React 18**: Modern React with hooks
- **Vite**: Fast build tool and development server
- **React Router**: Client-side routing
- **Tailwind CSS**: Utility-first CSS framework
- **PostCSS**: CSS processing
- **Autoprefixer**: CSS vendor prefixing

## Getting Started

### Prerequisites

Make sure you have Node.js installed on your machine.

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd portfolio-frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Building for Production

1. Build the application:
```bash
npm run build
```

2. Preview the production build:
```bash
npm run preview
```

## Project Structure

```
portfolio-frontend/
src/
  components/          # Reusable React components
    Navbar.jsx        # Navigation bar
    Hero.jsx          # Hero section
    About.jsx         # About section
    Projects.jsx      # Projects showcase
    Skills.jsx        # Skills section
    Contact.jsx       # Contact form
    Footer.jsx        # Footer component
  styles/             # CSS files
    index.css         # Main stylesheet with Tailwind
  assets/             # Static assets (images, etc.)
  main.jsx            # Application entry point
  App.jsx             # Main App component
public/               # Public assets
index.html            # HTML template
```

## Customization

### Personal Information

Update the following files with your personal information:

1. **Hero Section** (`src/components/Hero.jsx`):
   - Update your name and job title
   - Modify the introduction text
   - Update social media links

2. **About Section** (`src/components/About.jsx`):
   - Replace the placeholder image with your photo
   - Update your experience and story
   - Adjust the statistics

3. **Projects Section** (`src/components/Projects.jsx`):
   - Replace with your actual projects
   - Update project descriptions and technologies
   - Add your GitHub and demo links

4. **Skills Section** (`src/components/Skills.jsx`):
   - Update your technical skills
   - Adjust proficiency levels
   - Add or remove skill categories

5. **Contact Section** (`src/components/Contact.jsx`):
   - Update your contact information
   - Add your social media links
   - Customize the contact form

### Styling

The project uses Tailwind CSS for styling. You can customize the theme by editing the `tailwind.config.js` file.

## Deployment

### Vercel

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically on push to main branch

### Netlify

1. Build the project: `npm run build`
2. Deploy the `dist` folder to Netlify
3. Configure build settings: `npm run build` and `dist` as output folder

### Other Platforms

The project can be deployed to any static hosting service that supports React applications.

## Contributing

Feel free to submit issues and enhancement requests!

## License

This project is open source and available under the [MIT License](LICENSE).

---

**Note**: Remember to replace all placeholder content (names, emails, project details, etc.) with your actual information before deploying.
