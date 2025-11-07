# Al-Jory Developments - Landing Page

A production-ready, responsive landing page for Al-Jory Developments built with modern web technologies. This project demonstrates best practices in React development, accessibility, performance optimization, and testing.

## 🚀 Features

- **Modern Tech Stack**: Vite + React (JSX) + Tailwind CSS
- **Responsive Design**: Mobile-first, fully responsive across all devices
- **State Management**: Zustand for global state
- **Form Validation**: React Hook Form + Zod for robust form handling
- **Hero Slider**: Swiper.js for beautiful, smooth slider transitions
- **SEO Optimized**: Meta tags, Open Graph, Twitter Cards, and JSON-LD schema
- **Accessibility**: WCAG compliant with keyboard navigation, ARIA labels, and semantic HTML
- **Performance**: Code splitting, lazy loading, optimized bundle size
- **Testing**: Unit tests (Vitest + React Testing Library) and E2E tests (Playwright)
- **CI/CD**: GitHub Actions for automated linting, testing, and building

## 📋 Prerequisites

- Node.js 18+ (recommended: 20+)
- npm 9+ or yarn 3+

## 🛠️ Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd my-project
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file (optional):
```bash
VITE_CONTACT_API_ENDPOINT=/api/contact
```

## 🏃 Development

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint errors automatically
- `npm run format` - Format code with Prettier
- `npm run format:check` - Check code formatting
- `npm run test` - Run unit tests with Vitest
- `npm run test:ui` - Run tests with UI mode
- `npm run test:e2e` - Run E2E tests with Playwright
- `npm run test:e2e:ui` - Run E2E tests with UI mode

## 🏗️ Build

Build the project for production:

```bash
npm run build
```

The built files will be in the `dist` directory, ready to be deployed to any static hosting service.

## 📦 Deployment

### Static Hosting Services

The project builds to static files that can be deployed to:

- **Vercel**: Connect your GitHub repository and deploy automatically
- **Netlify**: Drag and drop the `dist` folder or connect via Git
- **GitHub Pages**: Use GitHub Actions to deploy on push
- **AWS S3 + CloudFront**: Upload `dist` to S3 and serve via CloudFront
- **Any static hosting**: Upload the `dist` folder contents

### Environment Variables

For production, set the contact API endpoint:

```bash
VITE_CONTACT_API_ENDPOINT=https://api.example.com/contact
```

### Backend Integration

The contact form is configured to POST to `/api/contact`. To integrate with your backend:

1. Update `VITE_CONTACT_API_ENDPOINT` in your `.env` file or production environment
2. Ensure your backend accepts POST requests with the following payload:
   ```json
   {
     "firstName": "string",
     "lastName": "string",
     "email": "string",
     "message": "string"
   }
   ```
3. The form includes a honeypot field for spam protection. For additional protection, uncomment the reCAPTCHA code in `ContactForm.jsx` and add your site key.

## 🧪 Testing

### Unit Tests

Run unit tests:

```bash
npm run test
```

Tests are located in `src/components/__tests__/` and use Vitest + React Testing Library.

### E2E Tests

Run end-to-end tests:

```bash
npm run test:e2e
```

E2E tests are located in `tests/e2e/` and use Playwright to test the contact form and user interactions.

## 📁 Project Structure

```
my-project/
├── .github/
│   └── workflows/
│       └── ci.yml              # GitHub Actions CI workflow
├── public/                      # Static assets
├── src/
│   ├── components/             # React components
│   │   ├── __tests__/          # Component tests
│   │   ├── About.jsx
│   │   ├── ContactForm.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Modal.jsx
│   │   ├── Navbar.jsx
│   │   └── Projects.jsx
│   ├── constants/              # Constants and configuration
│   │   └── index.js
│   ├── store/                  # Zustand store
│   │   └── useStore.js
│   ├── test/                   # Test setup
│   │   └── setup.js
│   ├── utils/                  # Utility functions
│   │   ├── api.js
│   │   └── scroll.js
│   ├── App.jsx                 # Main app component
│   ├── index.css              # Global styles + Tailwind config
│   └── main.jsx               # Entry point
├── tests/
│   └── e2e/                    # E2E tests
│       └── contact-form.spec.js
├── .prettierrc                 # Prettier configuration
├── .prettierignore
├── eslint.config.js           # ESLint configuration
├── index.html                  # HTML template
├── package.json
├── playwright.config.js       # Playwright configuration
├── README.md
└── vite.config.js             # Vite configuration
```

## 🎨 Design Tokens

The project uses a custom color palette defined in `src/index.css`:

- `--color-1: #2F3C21` (Primary - Dark Green)
- `--color-2: #E8D4A8` (Secondary - Beige)
- `--color-3: #DDA472` (Accent - Tan)
- `--color-4: #E99145` (Accent Light - Orange)
- `--color-5: #FFFFFF` (White)

These colors are accessible and used throughout the application via Tailwind CSS classes.

## ♿ Accessibility

The project follows WCAG 2.1 AA guidelines:

- Semantic HTML elements
- ARIA labels and roles where needed
- Keyboard navigation support
- Focus indicators
- Skip to content link
- Alt text for images
- Reduced motion support

## 🔧 Configuration

### Tailwind CSS

Tailwind is configured via `@tailwindcss/vite` plugin. Custom colors are defined in `src/index.css` using the `@theme` directive (Tailwind v4).

### ESLint + Prettier

- ESLint: Configured for React with recommended rules
- Prettier: Integrated with ESLint to avoid conflicts
- Format on save: Recommended to configure in your editor

### Vitest

Test configuration is in `vite.config.js`. Tests use jsdom for browser simulation.

### Playwright

E2E test configuration is in `playwright.config.js`. Tests run against multiple browsers and viewports.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Make your changes
4. Run tests: `npm run test && npm run test:e2e`
5. Run linting: `npm run lint && npm run format:check`
6. Commit your changes: `git commit -m 'Add amazing feature'`
7. Push to the branch: `git push origin feature/amazing-feature`
8. Open a Pull Request

### Code Style

- Follow ESLint rules
- Use Prettier for formatting
- Write meaningful commit messages
- Add tests for new features
- Update documentation as needed

## 📝 License

This project is proprietary software for Al-Jory Developments.

## 🆘 Support

For questions or issues, please contact:
- Email: info@aljorydevelopments.com
- Phone: +1 (234) 567-8900

## 🙏 Acknowledgments

- [Vite](https://vitejs.dev/) - Next-generation frontend tooling
- [React](https://react.dev/) - UI library
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [Swiper](https://swiperjs.com/) - Modern slider
- [React Hook Form](https://react-hook-form.com/) - Form library
- [Zod](https://zod.dev/) - Schema validation
- [Zustand](https://zustand-demo.pmnd.rs/) - State management
- [Vitest](https://vitest.dev/) - Testing framework
- [Playwright](https://playwright.dev/) - E2E testing
