# GIS Portfolio Setup & Customization Guide

## Initial Setup

### Step 1: Update Basic Information

Open each HTML file and update the following placeholders:

#### In all files (index.html, about.html, resume.html, contact.html):
- Replace "Portfolio - Aleksandr Petrov" with your name
- Update footer year and copyright information
- Add your social media links

#### in about.html:
```html
<!-- Replace this -->
<p>Welcome to my GIS portfolio...</p>

<!-- With your bio -->
<p>Welcome to my GIS portfolio. I am a geospatial analyst with X years of experience in...</p>
```

#### In resume.html:
- Add your professional experience
- List your education
- Update skills and certifications

#### In contact.html:
- Add your email address
- Add your phone number
- Update location information
- Configure the contact form backend (optional)

### Step 2: Add Your Projects

#### Create Project Pages

1. Copy `project-template.html` to create new project pages:
   ```bash
   cp project-template.html project-1.html
   cp project-template.html project-2.html
   ```

2. Edit each project page with:
   - Project title
   - Project images and details
   - Technical stack used
   - Results and findings
   - Links to code/data repositories

#### Update Index Page

In `index.html`, update the tiles section:

```html
<article>
    <span class="image">
        <img src="images/thumbs/project1_thumb.jpg" alt="Project 1" />
    </span>
    <header class="major">
        <h3><a href="project-1.html" class="link">Your Project Title</a></h3>
        <p>Brief description of your project</p>
    </header>
</article>
```

### Step 3: Add Images

#### Project Thumbnails
- Place in: `images/thumbs/`
- Recommended size: 400x300px
- Format: JPG or PNG
- Naming: `project1_thumb.jpg`, `project2_thumb.jpg`, etc.

#### Full Project Images
- Place in: `images/` or `images/fulls/`
- Include detailed project screenshots
- Use high resolution (at least 1000px width)

#### Favicon
- Place in: `images/favicons/`
- Create favicon files using online tools or design software

### Step 4: Update Social Links

Find and replace social media links throughout the site:

```html
<!-- Example for LinkedIn -->
<a href="https://linkedin.com/in/yourprofile" class="icon brands alt fa-linkedin-in">
    <span class="label">LinkedIn</span>
</a>

<!-- Example for GitHub -->
<a href="https://github.com/yourprofile" class="icon brands alt fa-github">
    <span class="label">GitHub</span>
</a>
```

## Customization Options

### Change Color Scheme

Edit `assets/css/main.css`:

```css
/* Find and replace primary color */
/* Default: #0066cc */
a { color: #0066cc; }

/* Find and replace accent color for gradients */
/* Default: linear-gradient(135deg, #667eea 0%, #764ba2 100%) */
#banner {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}
```

### Change Fonts

Edit `assets/css/main.css`:

```css
body {
    font-family: 'Your Font Name', sans-serif;
}

h1, h2, h3, h4, h5, h6 {
    font-family: 'Your Font Name', sans-serif;
}
```

### Add Custom CSS

Create `assets/css/custom.css`:

```css
/* Your custom styles here */
body {
    background: #f5f5f5;
}

/* Override any default styles */
.tiles {
    grid-template-columns: repeat(3, 1fr);
}
```

Then add to all HTML files:

```html
<link rel="stylesheet" href="assets/css/custom.css" />
```

## Advanced Features

### Contact Form Backend

To enable the contact form, you can use:

#### Option 1: Netlify Forms
Add `netlify` attribute to your form:
```html
<form method="post" action="#" netlify>
```

#### Option 2: Formspree
1. Sign up at formspree.io
2. Update form action:
```html
<form method="post" action="https://formspree.io/f/YOUR_ID">
```

#### Option 3: Other Services
- EmailJS
- Basin
- Slack integration

### Add Google Analytics

Add to the `<head>` section of all HTML files:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```

### Embed Interactive Maps

You can embed interactive maps in your projects using:

#### Leaflet/Mapbox
```html
<div id="map" style="width: 100%; height: 500px;"></div>
<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
<script>
    var map = L.map('map').setView([51.505, -0.09], 13);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);
</script>
```

#### ArcGIS/Mapbox Embedded
```html
<iframe src="https://your-arcgis-url" style="width: 100%; height: 600px; border: none;"></iframe>
```

## SEO Optimization

### Update Meta Tags

Edit each HTML file's `<head>`:

```html
<meta name="description" content="Your GIS portfolio showcasing..." />
<meta name="keywords" content="GIS, mapping, analysis, cartography" />
<meta name="author" content="Your Name" />

<!-- Open Graph -->
<meta property="og:title" content="Your GIS Portfolio" />
<meta property="og:description" content="..." />
<meta property="og:image" content="https://yoursite.com/image.jpg" />
```

## Performance Tips

### Optimize Images
- Compress images using TinyPNG or similar tools
- Use modern formats (WebP)
- Specify image dimensions

### Lazy Loading
```html
<img src="image.jpg" alt="Description" loading="lazy" />
```

### Minimize CSS/JS
- Use production versions of files
- Consider using a build tool if needed

## Testing

### Browser Testing
- Test in Chrome, Firefox, Safari, and Edge
- Test on mobile devices
- Use Chrome DevTools for responsive testing

### Link Checking
- Verify all internal links work
- Check external links are correct
- Test contact form functionality

### Accessibility
- Use alt text for all images
- Maintain proper heading hierarchy
- Ensure sufficient color contrast
- Test with keyboard navigation

## Deployment Checklist

- [ ] All personal information updated
- [ ] All images added and optimized
- [ ] Social links configured
- [ ] Contact form tested
- [ ] Links verified
- [ ] Responsive design tested
- [ ] SEO meta tags added
- [ ] Analytics configured
- [ ] Browser compatibility checked

## Troubleshooting

### Images Not Showing
- Check file paths are correct
- Verify image files exist
- Check browser console for errors

### Styles Not Loading
- Clear browser cache (Ctrl+Shift+Delete)
- Verify CSS file paths
- Check for CSS syntax errors

### JavaScript Not Working
- Check browser console for errors
- Verify script file paths
- Ensure scripts are loaded in correct order

## Need Help?

- Check the main README.md
- Review the template source: https://html5up.net/forty
- Mozilla Developer Network: https://developer.mozilla.org
- Stack Overflow: https://stackoverflow.com

---

**Happy portfolio building!** 🗺️
