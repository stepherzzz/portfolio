# GIS Portfolio

A professional portfolio website template for showcasing Geospatial Analysis, Cartography, and GIS projects. Built on the responsive **Forty** HTML5 UP template with customizations for GIS professionals.

## Features

✨ **Responsive Design** - Works perfectly on desktop, tablet, and mobile devices
📊 **Portfolio Showcase** - Beautiful grid layout for displaying GIS projects
👤 **About Section** - Highlight your expertise and experience
📄 **Resume/CV Page** - Showcase your professional background
📧 **Contact Form** - Easy way for potential clients/employers to reach you
🗺️ **GIS-Focused** - Tailored for geospatial professionals
🎨 **Clean & Modern** - Professional appearance with smooth interactions

## Project Structure

```
portfolio/
├── index.html              # Main portfolio page
├── about.html              # About me page
├── resume.html             # Resume/CV page
├── contact.html            # Contact page
├── project-template.html   # Template for individual GIS projects
├── assets/
│   ├── css/
│   │   ├── main.css       # Main stylesheet
│   │   └── noscript.css   # Fallback styles
│   └── js/
│       ├── jquery.min.js             # jQuery compatibility layer
│       ├── main.js                   # Main JavaScript
│       ├── browser.min.js            # Browser detection
│       ├── breakpoints.min.js        # Responsive breakpoints
│       ├── util.js                   # Utility functions
│       ├── jquery.scrolly.min.js     # Smooth scrolling
│       └── jquery.scrollex.min.js    # Advanced scroll handling
├── images/
│   ├── thumbs/             # Thumbnail images for projects
│   └── favicons/           # Favicon files
└── README.md               # This file
```

## Quick Start

### 1. Basic Setup

- Clone or download this portfolio template
- Customize the content in `index.html`, `about.html`, `resume.html`, and `contact.html`
- Replace placeholder images in the `images/thumbs/` folder with your project screenshots
- Update social media links in the footer

### 2. Customize Your Portfolio

#### Update Header Information
Edit the main pages to include:
- Your name and title
- Professional headshot (if desired)
- Your expertise areas
- Contact information

#### Add Your GIS Projects
- Use `project-template.html` as a template for individual project pages
- Create new HTML files for each project (e.g., `project-1.html`, `project-2.html`)
- Update the thumbnail links in `index.html` to point to your project pages

#### Social Links
Update the footer social media links in all HTML files with your actual profiles:
- LinkedIn
- GitHub
- Twitter
- Other professional networks

### 3. Adding Project Pages

Use the provided `project-template.html` as a starting point:

```html
<!-- Replace placeholder content with your project details -->
<h1>Your Project Title</h1>
<span class="image fit"><img src="images/your_project.jpg" alt="Project" /></span>
<h3>Project Overview</h3>
<p>Your project description, methodology, and results...</p>
```

## Usage Tips

### Creating Project Thumbnails
- Recommended size: 400x300px (4:3 ratio)
- Format: JPG or PNG
- Location: `images/thumbs/`

### Best Practices
- Use descriptive alt text for all images
- Keep descriptions concise but informative
- Provide links to code repositories (GitHub) and live demos
- Include technical details about tools used
- Show before/after comparisons where applicable

### Responsive Images
All images are automatically responsive and will scale appropriately for different screen sizes.

## Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with flexbox and grid
- **JavaScript (Vanilla)** - No dependencies required
- **jQuery** - Minimal compatibility layer (can be replaced)
- **Responsive Design** - Mobile-first approach

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Customization

### Colors and Typography

Edit `assets/css/main.css` to customize:
- Primary color: Look for `#0066cc` and replace with your preferred color
- Fonts: Modify the `font-family` declarations
- Spacing and layout: Adjust `padding`, `margin`, and grid values

### Adding Custom CSS

Create a new file `assets/css/custom.css` and link it after `main.css`:
```html
<link rel="stylesheet" href="assets/css/custom.css" />
```

### Adding JavaScript

Add custom scripts in `assets/js/custom.js`:
```html
<script src="assets/js/custom.js"></script>
```

## Deployment

### Deploy to GitHub Pages

1. Create a GitHub repository named `<username>.github.io`
2. Push your portfolio files to the repository
3. Your portfolio will be live at `https://<username>.github.io`

### Deploy to Other Hosts

This is a static website and can be deployed to:
- Netlify
- Vercel
- AWS S3
- Heroku
- Any web hosting service

## License

This portfolio template is based on the **Forty** template by HTML5 UP, which is free for personal and commercial use under the CCA 3.0 license.

- Original Template: [Forty by HTML5 UP](https://html5up.net/forty)
- License: [CCA 3.0](https://html5up.net/license)

## Credits

- **Original Template**: [HTML5 UP](https://html5up.net) by @ajlkn
- **Icons**: Font Awesome
- **Modifications**: Adapted for GIS professionals

## Tips for GIS Portfolio Success

1. **Showcase Quality Maps** - Include high-resolution images of your best cartographic work
2. **Document Your Process** - Explain your methodology and tools used
3. **Highlight Skills** - Clearly list GIS software and programming languages you use
4. **Include Results** - Show statistical analyses and key findings
5. **Link to Data** - Provide access to your data and code when possible
6. **Tell Stories** - Use maps and visualizations to tell compelling geographic stories
7. **Keep It Updated** - Regularly add new projects and update your experience

## Support

For questions or issues with the template, refer to:
- [HTML5 UP Documentation](https://html5up.net)
- CSS documentation: [MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/CSS)
- JavaScript help: [MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

---

**Ready to showcase your GIS work? Start customizing this portfolio today!** 🗺️
