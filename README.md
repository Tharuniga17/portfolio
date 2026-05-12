# Portfolio Website - Tharuniga

A modern, responsive portfolio website showcasing your projects, skills, and experience as a Full-Stack Developer.

## 📁 Project Structure

```
Portfolio/
├── index.html          # Main portfolio page
├── styles.css          # Styling and animations
├── script.js           # Interactive features and smooth scrolling
└── README.md           # This file
```

## 🚀 Features

- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices
- **Smooth Animations** - Interactive elements with smooth transitions and scroll animations
- **Modern UI** - Clean, professional design with gradient backgrounds
- **Skill Showcase** - Animated progress bars showing your technical proficiency
- **Project Portfolio** - Featured projects with descriptions and technology tags
- **Social Links** - Direct links to LinkedIn and GitHub profiles
- **Navigation** - Sticky navbar with smooth scrolling to sections

## 📝 Customization Guide

### Personal Information
Update the following in `index.html`:

1. **Name & Title** (Line 79-81)
   ```html
   <h1 class="name">THARUNIGA</h1>
   <h2 class="title">Full-Stack Developer</h2>
   ```

2. **Bio/About Section** (Line 82-88)
   Update the paragraph with your bio

3. **Email Link** (Line 139)
   ```html
   <a href="mailto:your.email@example.com" class="social-btn" title="Email">
   ```

### Skills
Modify the Skills section (Lines 103-139) to add or remove skills:

```html
<div class="skill-card">
    <div class="skill-icon">
        <i class="fab fa-html5"></i>  <!-- Change icon -->
    </div>
    <h3>HTML</h3>
    <div class="progress-bar">
        <div class="progress" style="width: 90%;"></div>  <!-- Change percentage -->
    </div>
    <p>90%</p>
</div>
```

**Icon Resources:**
- Font Awesome Icons: https://fontawesome.com/icons

### Projects
Edit the Projects section (Lines 151-247) to add or update your projects:

```html
<div class="project-card">
    <div class="project-header">
        <div class="project-icon"><i class="fas fa-comments"></i></div>
        <h3>Project Name</h3>
    </div>
    <p class="project-subtitle">Your Subtitle</p>
    <p class="project-description">Your project description</p>
    <div class="project-tech">
        <span class="tech-tag">Tech</span>
    </div>
    <a href="#" class="project-link">Explore <i class="fas fa-arrow-right"></i></a>
</div>
```

### Social Links
Update your social profiles (Lines 127-137):

```html
<a href="https://www.linkedin.com/in/your-profile/" class="social-btn" target="_blank" title="LinkedIn">
    <i class="fab fa-linkedin"></i>
</a>
<a href="https://github.com/your-username" class="social-btn" target="_blank" title="GitHub">
    <i class="fab fa-github"></i>
</a>
```

## 🎨 Color Customization

Edit the CSS variables in `styles.css` (Lines 9-16):

```css
:root {
    --primary-color: #0066ff;        /* Main blue color */
    --secondary-color: #00d4ff;      /* Cyan accent */
    --dark-bg: #0a0e27;              /* Dark background */
    --light-bg: #e8f0ff;             /* Light background */
    --card-bg: #ffffff;              /* Card background */
    --text-dark: #1a1a1a;            /* Dark text */
    --text-light: #666666;           /* Light text */
    --accent-color: #ff6b6b;         /* Red accent */
}
```

## 🚀 How to Use

1. **Extract the files** to your desired location
2. **Open in browser** - Simply double-click `index.html` or open it in your browser
3. **Customize** - Edit the sections above with your information
4. **Deploy** - Upload all files to your hosting service

## 📱 Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## 🔗 Resources

- **Font Awesome Icons**: https://fontawesome.com/
- **Google Fonts**: https://fonts.google.com/
- **CSS Gradients**: https://cssgradient.io/

## 📧 Contact

For questions or suggestions about customizing your portfolio, feel free to reach out!

---

**Made with ❤️ | Last Updated: April 2026**
