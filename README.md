# INNSOLE - Medical-Grade Portable Cooling Device Website

A fully responsive, mobile-first website for INNSOLE, featuring a modern medical-grade design with smooth animations and a comprehensive pre-booking system.

## 🎨 Design Features

- **Ultra-clean minimal UI** with medical-grade professional look
- **Mobile-first responsive design** that works on all devices
- **Smooth animations** and micro-interactions
- **Sticky bottom navigation bar** for mobile devices
- **Brand color palette** extracted from logo:
  - Primary Blue: `#2A7CC7`
  - Text Dark: `#0F1F2F`
  - Light Background: `#F7FBFF`
  - White: `#FFFFFF`

## 📁 File Structure

```
Insole/
├── index.html          # Main HTML file with all sections
├── style.css           # Complete stylesheet with design system
├── script.js           # JavaScript for interactions and form handling
└── README.md           # This file
```

## 🚀 Quick Start

### Local Development

1. **Open the website:**
   - Simply open `index.html` in your web browser
   - Or use a local server (recommended):
     ```bash
     # Using Python
     python -m http.server 8000
     
     # Using Node.js (http-server)
     npx http-server
     
     # Using PHP
     php -S localhost:8000
     ```

2. **View in browser:**
   - Navigate to `http://localhost:8000`
   - The website is fully functional without a backend (form will show error until backend is configured)

## 📱 Website Sections

1. **HOME** - Hero section with key features and highlights
2. **ABOUT** - Company information and founders
3. **PRODUCT** - Detailed product features and specifications
4. **PRE-BOOK** - Pre-booking form for customers
5. **CONTACT** - Contact information and social links

## 🔧 Backend Integration

### Prerequisites

The pre-booking form requires a backend to:
- Store data in Excel format
- Send email notifications to admin

### Setup Instructions

1. **Update Backend URL:**
   - Open `script.js`
   - Find line 82: `const BACKEND_URL = 'YOUR_BACKEND_URL/api/prebooking';`
   - Replace with your actual backend endpoint

2. **Backend Requirements:**
   - POST endpoint: `/api/prebooking`
   - Accept JSON payload
   - Save to Excel file
   - Send email via Resend API

3. **Environment Variables:**
   ```env
   RESEND_API_KEY=re_Lp9TSuny_2TsfTif7x4tpRvNuW5anPBYc
   ADMIN_EMAIL=insolelm@gmail.com
   FRONTEND_URL=https://seris.site
   CLOUDINARY_CLOUD_NAME=dvatkduf0
   CLOUDINARY_API_KEY=826268689346784
   CLOUDINARY_API_SECRET=o5EV4ldFNTBiLIJyO7J0j8T9gnU
   ```

4. **Example Backend (Node.js):**
   - See detailed implementation in `script.js` comments (lines 150-250)
   - Required packages: `express`, `cors`, `xlsx`, `resend`

### Quick Backend Setup

```bash
# Create backend directory
mkdir innsole-backend
cd innsole-backend

# Initialize Node.js project
npm init -y

# Install dependencies
npm install express cors xlsx resend dotenv

# Create server.js (copy example from script.js comments)
# Create .env file with environment variables

# Run server
node server.js
```

## 📋 Form Data Structure

The pre-booking form collects:
- Full Name
- Phone Number
- Email
- City
- Type of Medicine Stored
- Quantity
- Message (optional)
- Timestamp (auto-generated)

## 🎯 Features

### Responsive Design
- Mobile-first approach
- Breakpoints: 768px (tablet), 1024px (desktop), 1280px (large desktop)
- Sticky bottom navigation on mobile
- Full-width content blocks

### Animations
- Fade-in effects on scroll
- Hover animations on cards
- Smooth scrolling between sections
- Form submission feedback

### Accessibility
- Semantic HTML5 elements
- ARIA labels for icons
- Keyboard navigation support
- High contrast text

### SEO Optimization
- Proper meta tags
- Descriptive title
- Semantic heading structure
- Alt text for images (when added)

## 🎨 Customization

### Colors
Edit CSS variables in `style.css` (lines 10-30):
```css
:root {
    --primary-blue: #2A7CC7;
    --text-dark: #0F1F2F;
    --light-bg: #F7FBFF;
    --white: #FFFFFF;
}
```

### Content
- Edit text directly in `index.html`
- Update founder names in About section
- Modify feature list in Product section
- Change contact details in Contact section

### Styling
- All styles are in `style.css`
- Mobile-first approach (base styles for mobile, media queries for larger screens)
- BEM-like naming convention for classes

## 📦 Deployment

### Static Hosting (Recommended)

1. **Netlify:**
   ```bash
   # Install Netlify CLI
   npm install -g netlify-cli
   
   # Deploy
   netlify deploy --prod
   ```

2. **Vercel:**
   ```bash
   # Install Vercel CLI
   npm install -g vercel
   
   # Deploy
   vercel --prod
   ```

3. **GitHub Pages:**
   - Push to GitHub repository
   - Enable GitHub Pages in repository settings
   - Select main branch

### Traditional Hosting
- Upload all files to your web server
- Ensure `index.html` is in the root directory
- Configure backend URL before deployment

## 🔍 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📝 Notes

- The website uses **pure HTML, CSS, and JavaScript** (no frameworks)
- **Font Awesome 6.4.0** for icons
- **Google Fonts (Inter)** for typography
- All animations use CSS transitions and keyframes
- Form validation includes real-time feedback

## 🐛 Troubleshooting

### Form not submitting
- Check browser console for errors
- Verify backend URL is correct in `script.js`
- Ensure backend server is running
- Check CORS configuration on backend

### Styles not loading
- Clear browser cache
- Check file paths are correct
- Verify `style.css` is in same directory as `index.html`

### Bottom nav not showing
- Only visible on mobile devices (< 768px width)
- Use browser dev tools to test responsive view

## 📞 Support

For questions or issues:
- Email: insolelm@gmail.com
- Location: Chromepet, Chennai, Tamil Nadu, India

## 📄 License

© 2025 INNSOLE. All rights reserved.

---

**Built with ❤️ for better healthcare accessibility**
