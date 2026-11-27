# BingeWatch - Movie & TV Series Streaming Platform

A modern React-based streaming application for discovering and watching movies and TV series.

## Features

- 🎬 Browse Movies & TV Series
- 🔐 User Authentication & Secure Login
- 🎭 Cast Information & Details
- 🎥 Trailer Preview
- 💳 Subscription Plans
- 📱 Responsive Design
- ⚡ Optimized Performance

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Git

## Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd BingeWatch-V2.0-main
```

2. **Install dependencies**
```bash
npm install
```

3. **Setup environment variables**
```bash
# Copy the example env file
cp .env.example .env

# Edit .env and add your API endpoint
REACT_APP_API_BASE_URL=https://your-api-url/api
```

4. **Start the development server**
```bash
npm start
```

The application will open in your browser at `http://localhost:3000`

## Available Scripts

### Development
```bash
npm start
```
Runs the app in development mode.

### Production Build
```bash
npm run build
```
Builds the app for production to the `build` folder.

### Testing
```bash
npm test
```
Runs the test suite.

## Project Structure

```
src/
├── components/
│   ├── common/               # Reusable components
│   │   ├── ErrorBoundary.jsx
│   │   └── LoadingSpinner.jsx
│   ├── pages/               # Page components
│   │   ├── Home.jsx
│   │   ├── MovieOpenPage.jsx
│   │   ├── MoviesPage.jsx
│   │   ├── Login-Signup/
│   │   └── Common Page/
│   ├── assets/              # Images, videos, CSS
│   └── Main.jsx             # Main routing component
├── constants/               # Data constants
│   └── movieData.js
├── App.js
└── index.js
```

## Key Features Implementation

### Code Splitting
Components are lazy-loaded using `React.lazy()` to improve initial load time.

### Error Handling
Global error boundary catches and displays errors gracefully.

### Loading States
Suspense boundaries with loading spinners provide feedback during component loading.

### Authentication
- Secure token-based authentication
- Protected routes
- LocalStorage session management

### Performance Optimizations
- Lazy loading of components and images
- Code splitting for faster initial loads
- Optimized asset management
- Efficient data structure organization

## Environment Variables

Create a `.env` file in the root directory with:

```
REACT_APP_API_BASE_URL=https://server-production-f59c.up.railway.app/api
REACT_APP_ENV=production
```

## API Integration

The app communicates with the backend API for:
- User login and authentication
- Movie/TV series data
- User subscriptions

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Tips

1. **Images**: Use optimized formats (WebP, JPEG) with lazy loading
2. **Videos**: Implement progressive loading for trailers
3. **Caching**: Leverage browser caching for static assets
4. **Code Splitting**: Components are split by route for faster initial load

## Troubleshooting

### Login Issues
- Verify your API endpoint in `.env`
- Check network requests in browser DevTools
- Ensure backend server is running

### Slow Loading
- Clear browser cache
- Check network throttling in DevTools
- Verify image optimization

### Build Issues
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

## Contributing

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## License

This project is private and proprietary.

## Support

For issues and support, contact the development team.

## Future Enhancements

- [ ] User watchlist and favorites
- [ ] Advanced search and filtering
- [ ] Social sharing features
- [ ] Offline viewing capability
- [ ] Multi-language support
- [ ] Dark/Light theme toggle
- [ ] Mobile app (React Native)

## Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Hosting
Upload the `build` folder to your hosting service (GitHub Pages, Vercel, Netlify, etc.)

### Environment Configuration
Update `.env` with production API endpoints before deployment.

---

**Last Updated:** May 2026
**Version:** 2.0


