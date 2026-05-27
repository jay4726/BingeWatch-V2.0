# Deployment Guide - BingeWatch

## Pre-Deployment Checklist

### ✅ Code Quality
- [x] Fixed login response data structure issue
- [x] Added error boundaries for error handling
- [x] Implemented code splitting with React.lazy()
- [x] Created reusable components and utilities
- [x] Added loading spinners

### ✅ Performance Optimizations
- [x] Code splitting: 86.73 kB (gzipped)
- [x] Component lazy loading reduces initial bundle
- [x] API client with interceptors for better error handling
- [x] Environment variable configuration

### ✅ Security & Configuration
- [x] Environment variables (.env) setup
- [x] API base URL configuration
- [x] Token-based authentication
- [x] Protected routes with PrivateRoute

## Building for Production

```bash
# Install dependencies
npm install

# Create optimized build
npm run build

# Test the build locally
npm install -g serve
serve -s build
```

## Build Output Analysis

```
File sizes after gzip:
- Main JS: 86.73 kB
- Main CSS: 48.57 kB
- Chunks: 21.4 kB, 20.14 kB, 13.4 kB, etc.
```

### Bundle Size Breakdown
- **Main bundle**: 86.73 KB (gzipped)
- **Route-based code splits**: Automatically created
- **CSS**: 48.57 KB (gzipped)

## Deployment Options

### Option 1: GitHub Pages

```bash
# Update package.json
"homepage": "https://yourusername.github.io/BingeWatch-V2.0-main"

# Build and deploy
npm run build
npm install --save-dev gh-pages
npm run deploy
```

### Option 2: Vercel (Recommended)

1. Push code to GitHub
2. Connect repository to Vercel
3. Set environment variables in Vercel dashboard:
   ```
   REACT_APP_API_BASE_URL=https://your-api.com/api
   REACT_APP_ENV=production
   ```
4. Deploy automatically on push

### Option 3: Netlify

1. Connect GitHub repository
2. Build command: `npm run build`
3. Publish directory: `build`
4. Add environment variables in settings
5. Deploy

### Option 4: AWS S3 + CloudFront

```bash
# Build the project
npm run build

# Upload to S3
aws s3 sync build/ s3://your-bucket-name/

# Invalidate CloudFront cache
aws cloudfront create-invalidation --distribution-id YOUR_ID --paths "/*"
```

### Option 5: Docker Deployment

Create `Dockerfile`:
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
FROM nginx:alpine
COPY --from=0 /app/build /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

Build and run:
```bash
docker build -t bingewatch .
docker run -p 80:80 bingewatch
```

## Environment Configuration

### Development
```env
REACT_APP_API_BASE_URL=http://localhost:5000/api
REACT_APP_ENV=development
```

### Production
```env
REACT_APP_API_BASE_URL=https://api.bingewatch.com/api
REACT_APP_ENV=production
```

## Post-Deployment Steps

### 1. Verify Deployment
- [ ] Test all routes work
- [ ] Test login/authentication
- [ ] Verify API calls reach backend
- [ ] Test on different browsers (Chrome, Firefox, Safari, Edge)
- [ ] Test on mobile devices

### 2. Performance Monitoring
- Use Lighthouse to check performance score
- Check Core Web Vitals
- Monitor bundle size over time

### 3. Error Monitoring
- Setup Sentry or similar error tracking
- Monitor console errors
- Track user-facing errors

### 4. SEO Optimization
```html
<!-- Update public/index.html -->
<meta name="description" content="Stream your favorite movies and shows">
<meta name="keywords" content="movies, streaming, shows, entertainment">
<meta name="og:title" content="BingeWatch - Your Entertainment Hub">
```

## Performance Tips for Production

1. **Enable Gzip compression** on server
2. **Use CDN for static assets**
3. **Set cache headers**:
   - HTML: No cache (max-age=0)
   - JS/CSS: 1 year cache (immutable)
   - Images: 30 days cache
4. **Enable HTTP/2 Server Push**
5. **Use image optimization** (WebP, lazy loading)
6. **Minify CSS/JS** (done by npm run build)

## Common Issues & Solutions

### Issue: White blank page on load
**Solution**: Check browser console for errors. Verify API_BASE_URL is correct.

### Issue: Slow initial load
**Solution**: 
- Enable gzip compression
- Use CDN for assets
- Consider service worker for caching

### Issue: API calls failing
**Solution**:
- Verify CORS is enabled on backend
- Check API endpoint in .env
- Verify authentication token is being sent

### Issue: Build size too large
**Solution**:
- Analyze bundle: `npm install --save-dev webpack-bundle-analyzer`
- Remove unused dependencies
- Implement more aggressive code splitting

## Rollback Plan

If deployment goes wrong:

```bash
# Revert to previous deployment
git revert HEAD
npm run build
# Redeploy
```

## Monitoring & Maintenance

### Weekly Tasks
- Check error logs
- Monitor API performance
- Review user feedback

### Monthly Tasks
- Update dependencies: `npm update`
- Review security advisories: `npm audit`
- Optimize images and assets
- Check performance metrics

### Quarterly Tasks
- Major dependency updates
- Performance optimization review
- User analytics analysis

## API Endpoints Expected

Ensure backend provides these endpoints:

```
POST   /api/login           - User login
POST   /api/signup          - User registration
GET    /api/movies          - List movies
GET    /api/movies/:id      - Movie details
GET    /api/trailers        - Movie trailers
GET    /api/subscriptions   - Subscription plans
POST   /api/payments        - Create payment
```

## Backup Strategy

1. **Code**: Backup on GitHub (already done)
2. **Database**: Regular backups from backend
3. **Logs**: Archive logs monthly
4. **Assets**: Backup S3 bucket

## Support Contacts

- **Backend Issues**: Backend team contact
- **Deployment Issues**: DevOps team contact
- **Frontend Issues**: Frontend team contact

---

**Last Updated**: May 2026
**Version**: 2.0
**Status**: Ready for Production ✅
