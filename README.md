# 3AM Digital Labs - Portfolio Presentation

A modern, interactive presentation portfolio showcasing 3AM Digital Labs' comprehensive digital transformation services. Built with React and featuring smooth animations, responsive design, and an engaging user experience.

## 🚀 Live Demo

[View Live Presentation](https://3AM-Company.github.io/3AM-TM/)

## ✨ Features

- **Interactive Presentation**: Navigate through slides using mouse scroll, drag, or keyboard
- **Responsive Design**: Optimized for all screen sizes from mobile to desktop
- **Smooth Animations**: Powered by Framer Motion for engaging transitions
- **Modern UI**: Clean, professional design with burgundy-to-red gradient theme
- **Floating Elements**: Dynamic icons and visual elements for enhanced engagement
- **Fullscreen Support**: Immersive presentation experience
- **Touch Support**: Mobile-friendly drag navigation

## 🛠️ Technology Stack

- **React 18** - Modern React with hooks
- **Styled Components** - CSS-in-JS styling
- **Framer Motion** - Smooth animations and transitions
- **React Icons** - Comprehensive icon library
- **GitHub Pages** - Hosting and deployment

## 📋 Presentation Slides

1. **Title Slide** - Company branding and floating tech icons
2. **Company Overview** - Mission, location, and key statistics
3. **Mission & Vision** - Core values and company philosophy
4. **Core Technology Solutions** - Technical capabilities and services
5. **Digital Marketing & Brand** - Marketing services and expertise
6. **Technology Projects** - Showcase of technical implementations
7. **Marketing Projects** - Digital marketing case studies
8. **Why Choose Us** - Competitive advantages and unique value
9. **Contact Information** - Get in touch with our team

## 🚀 Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/3AM-Company/3AM-TM.git
   cd 3AM-TM
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000` to view the presentation

### Building for Production

```bash
npm run build
```

This creates a `build` folder with optimized production files.

## 🎮 Navigation Controls

- **Mouse Scroll**: Scroll up/down to navigate between slides
- **Drag**: Click and drag left/right to change slides
- **Keyboard**: Use arrow keys or spacebar for navigation
- **Fullscreen**: Press 'F' key or click the fullscreen button
- **Slide Indicators**: Click the dots on the right to jump to specific slides

## 📱 Responsive Design

The presentation is fully responsive and optimized for:
- **Desktop**: Full experience with all animations and effects
- **Tablet**: Adapted layout with touch-friendly navigation
- **Mobile**: Streamlined interface with mobile-optimized content

## 🚀 Deployment

### GitHub Pages (Recommended)

1. **Update the homepage URL** in `package.json`:
   ```json
   "homepage": "https://3AM-Company.github.io/3AM-TM"
   ```

2. **Deploy using npm script**:
   ```bash
   npm run deploy
   ```

3. **Enable GitHub Pages** in your repository settings:
   - Go to Settings → Pages
   - Select "Deploy from a branch"
   - Choose "gh-pages" branch
   - Select "/ (root)" folder

### Manual Deployment

1. **Build the project**:
   ```bash
   npm run build
   ```

2. **Upload the `build` folder** to your hosting provider

## 🔧 Customization

### Updating Content

- **Company Information**: Edit `src/slides/` files to update slide content
- **Styling**: Modify styled components in each slide file
- **Colors**: Update the gradient colors in styled components
- **Animations**: Adjust Framer Motion configurations

### Adding New Slides

1. Create a new component in `src/slides/`
2. Add it to the `slides` array in `src/App.js`
3. Update the slide count and navigation

## 📁 Project Structure

```
src/
├── App.js                 # Main application component
├── index.js              # React entry point
├── index.css             # Global styles
└── slides/               # Individual slide components
    ├── Slide1.js         # Title slide
    ├── Slide2.js         # Company overview
    ├── Slide3.js         # Mission & vision
    ├── Slide4.js         # Core technology solutions
    ├── Slide5.js         # Digital marketing & brand
    ├── Slide6.js         # Technology projects
    ├── Slide7.js         # Marketing projects
    ├── Slide10.js        # Why choose us
    └── Slide11.js        # Contact information
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Contact

**3AM Digital Labs**
- **Location**: King Hussein Business Park, Amman, Jordan
- **Email**: info@3amdigitallabs.com
- **Website**: [3amdigitallabs.com](https://3amdigitallabs.com)

## 🙏 Acknowledgments

- React team for the amazing framework
- Framer Motion for smooth animations
- Styled Components for CSS-in-JS
- All the open-source contributors

---

**Built with ❤️ by 3AM Digital Labs**