# JobPortal - Responsive Job Portal Website

A professional, fully responsive job portal homepage built with **HTML5** and **CSS3** only (no JavaScript or frameworks).

## 📋 Project Overview

JobPortal is a modern job marketplace website designed to connect job seekers with employers. This project demonstrates professional web development practices with semantic HTML and responsive design.

## 📁 Files Included

1. **index.html** - Main homepage with all sections
2. **styles.css** - External CSS stylesheet with responsive design
3. **apply.html** - Dummy application form page
4. **README.md** - This documentation file

## ✨ Features

### Responsive Design
- ✅ Fully responsive for desktop, tablet, and mobile devices
- ✅ Mobile-first approach with CSS media queries
- ✅ Flexbox and CSS Grid layouts
- ✅ Touch-friendly buttons and interactive elements

### Modern UI/UX
- ✅ Card-based job listings
- ✅ Smooth hover animations and transitions
- ✅ Professional color scheme (Blue & Green)
- ✅ Google Fonts integration (Poppins & Inter)
- ✅ Modern spacing and typography

### Accessibility
- ✅ Semantic HTML5 structure
- ✅ ARIA labels for form inputs
- ✅ Keyboard navigation support
- ✅ High contrast text for readability
- ✅ Focus states for interactive elements

## 🎨 Homepage Sections

### 1. Header & Navigation
- Logo with gradient effect
- Navigation links with hover animations
- Sticky header for easy access
- Mobile-responsive navigation

### 2. Hero Section
- Eye-catching heading: "Find Your Dream Job"
- Subheading and description
- Job search form with:
  - Job title/keywords input
  - Location input
  - Search button

### 3. Featured Jobs
- 6 sample job cards in responsive grid
- Job information includes:
  - Job title and employment type
  - Company name
  - Location
  - Brief description
  - Salary range
  - "Apply Now" button

### 4. How It Works
- 3-step process explanation:
  1. Create Account
  2. Search Jobs
  3. Apply Easily
- Visual step cards with numbers
- Clear descriptions for each step

### 5. Call-to-Action Section
- Employer-focused section
- "Are you hiring?" message
- "Post a Job" button
- Gradient background

### 6. Footer
- About section
- Quick links
- Contact information
- Social media links
- Copyright and legal links

## 🎨 Color Scheme

```
Primary Colors:
- Blue: #0066CC
- Green: #10B981

Neutral Colors:
- Dark Text: #1F2937
- Light Text: #6B7280
- Border: #E5E7EB
- Light Background: #F9FAFB
```

## 📱 Responsive Breakpoints

- **Desktop**: 1200px and above
- **Tablet**: 768px - 1024px
- **Mobile**: Below 768px
- **Small Mobile**: Below 480px

## 🚀 How to Use

1. Open `index.html` in any modern web browser
2. The page is fully responsive - resize your browser to test mobile view
3. Click on navigation links to scroll to different sections
4. Click "Apply Now" buttons to navigate to the application form
5. All links are functional for navigation purposes

## 🔧 Customization

### Colors
Edit the CSS variables in `styles.css` under `:root`:
```css
:root {
    --primary-blue: #0066CC;
    --primary-green: #10B981;
    /* ... other colors ... */
}
```

### Fonts
Modify Google Fonts import in HTML:
```html
<link href="https://fonts.googleapis.com/css2?family=..." rel="stylesheet">
```

### Job Cards
Edit the HTML in `index.html` featured jobs section to update job listings.

### Spacing
Adjust spacing variables in CSS:
```css
--spacing-sm: 1rem;
--spacing-md: 1.5rem;
--spacing-lg: 2rem;
```

## 📦 Deployment

This project requires no build process. Simply:
1. Upload `index.html`, `styles.css`, and `apply.html` to your web server
2. Ensure all files are in the same directory
3. Open `index.html` in your browser

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## ✅ Best Practices Implemented

- **Semantic HTML**: Proper use of `<header>`, `<nav>`, `<section>`, `<article>`, `<footer>`
- **Responsive Design**: Mobile-first CSS with media queries
- **Accessibility**: ARIA labels, proper heading hierarchy, keyboard navigation
- **Performance**: External CSS, minimal inline styles
- **Code Organization**: Clear comments and logical structure
- **CSS Variables**: Reusable color and spacing values
- **Animations**: Smooth transitions and hover effects
- **Typography**: Professional font pairing with proper hierarchy

## 📝 Notes

- All "Apply Now" buttons link to `apply.html`
- Navigation links are functional for smooth scrolling
- Form elements are styled but not processed (no backend required)
- Images are not used - only CSS styling for visual appeal
- Print styles included for printing job listings

## 👨‍💻 Code Quality

- **W3C HTML5 Valid** - Passes semantic HTML validation
- **CSS3 Compatible** - Uses modern CSS features with fallbacks
- **No Framework Dependencies** - Pure HTML5 & CSS3
- **Modular CSS** - Well-organized sections with comments
- **DRY Principle** - Reusable classes and components

## 📄 License

This project is free to use for educational and commercial purposes.

---

**Created**: February 2026  
**Technology**: HTML5 & CSS3  
**Responsive**: Yes | Mobile-Friendly: Yes | Accessible: Yes
