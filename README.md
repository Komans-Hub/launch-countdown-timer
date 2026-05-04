# Launch Countdown Timer 🚀

A beautiful, responsive countdown timer web application built with React, Vite, and Tailwind CSS. Perfect for announcing product launches, events, or special occasions with an engaging flip-card display.

## Features ✨

- **Live Countdown Display**: Real-time countdown showing days, hours, minutes, and seconds until launch
- **Flip Card Animation**: Stylish animated flip cards for each time unit
- **Fully Responsive**: Optimized for mobile, tablet, and desktop screens
- **Accessible**: Screen reader support with live regions for accessibility
- **Starry Background**: Beautiful animated starry background effect
- **Social Footer**: Integrated social media links
- **Modern Tech Stack**: Built with React 19, Vite, and Tailwind CSS

## Tech Stack 🛠️

- **Framework**: React 19.2.5
- **Build Tool**: Vite 8.0.10
- **Styling**: Tailwind CSS 3.4.19 with PostCSS
- **Language**: JavaScript/JSX
- **Development**: ESLint for code quality

## Installation

### Prerequisites
- Node.js 16+ and npm or yarn

### Setup

1. **Clone or extract the project**
   ```bash
   cd launch-countdown-timer-src
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

## Getting Started

### Development Server

Start the development server with hot module replacement:

```bash
npm run dev
```

The app will be available at `http://localhost:5173` (or the next available port).

### Build for Production

Create an optimized production build:

```bash
npm run build
```

The built files will be in the `dist/` directory, ready to deploy.

### Preview Production Build

Preview the production build locally:

```bash
npm run preview
```

### Lint Code

Run ESLint to check code quality:

```bash
npm run lint
```

## Project Structure 📁

```
src/
├── App.jsx                 # Main app component with layout and styling
├── App.css                 # App-specific styles
├── main.jsx                # React entry point
├── index.css               # Global styles
├── components/
│   ├── CountdownTimer.jsx  # Main countdown timer component
│   ├── FlipCard.jsx        # Individual flip card component
│   ├── PageLayout.jsx      # Layout wrapper component
│   └── SocialFooter.jsx    # Social media links footer
├── hooks/
│   └── useCountdown.js     # Custom hook for countdown logic
└── assets/                 # Project assets

public/
├── bg-stars.svg            # Starry background image
└── [other static files]

Configuration Files:
├── vite.config.js          # Vite configuration
├── tailwind.config.js      # Tailwind CSS configuration
├── postcss.config.js       # PostCSS configuration
├── package.json            # Project dependencies and scripts
└── index.html              # HTML entry point
```

## Key Components

### CountdownTimer Component
The main countdown display component that:
- Calculates a target date 14 days in the future
- Uses the `useCountdown` hook for live updates
- Renders four FlipCard components
- Includes accessibility features for screen readers

### useCountdown Hook
A custom React hook that:
- Computes time remaining from current time to target date
- Updates every second using `setInterval`
- Pads values to 2 digits (e.g., "08", "03")
- Returns both formatted strings and raw values

### FlipCard Component
Displays individual time units with:
- Animated flip effect on value changes
- Label for the time unit (DAYS, HOURS, MINUTES, SECONDS)
- Responsive sizing

## Accessibility ♿

The application includes several accessibility features:

- **Screen Reader Support**: Live regions announce countdown changes
- **Semantic HTML**: Proper semantic markup for better screen reader experience
- **ARIA Labels**: Descriptive labels for sections and regions
- **Responsive Text**: Scales appropriately across different screen sizes

## Responsive Design 📱

The application is optimized for all screen sizes:
- **Mobile**: Optimized spacing and font sizes for small screens
- **Tablet**: Medium breakpoint adjustments
- **Desktop**: Full-featured layout with additional spacing

Tailwind breakpoints used:
- `sm` (640px)
- `md` (768px)
- `lg` (1024px)

## Customization

### Change Target Date
Edit the `useCountdown` hook call in [src/components/CountdownTimer.jsx](src/components/CountdownTimer.jsx) to modify the countdown logic.

### Styling
- Global styles: Edit [src/index.css](src/index.css)
- Tailwind configuration: Modify [tailwind.config.js](tailwind.config.js)
- Component-specific styles: Use inline Tailwind classes or [src/App.css](src/App.css)

### Background
Replace `bg-stars.svg` in the `public/` directory to change the background image.

## Deployment

### Vercel
```bash
npm run build
# Deploy the dist/ folder to Vercel
```

### Netlify
```bash
npm run build
# Deploy the dist/ folder to Netlify
```

### Traditional Hosting
1. Run `npm run build` to create the production build
2. Upload the contents of the `dist/` folder to your web server
3. Configure your server to serve `index.html` for all routes (SPA routing)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Considerations

- Efficient countdown updates using `setInterval`
- CSS animations for smooth flip card transitions
- Optimized bundle size with Vite
- Static background generation for minimal repaints

## License

[Add your license information here]

## Contributing

[Add contribution guidelines here]

---

**Happy Countdown! 🎉**
