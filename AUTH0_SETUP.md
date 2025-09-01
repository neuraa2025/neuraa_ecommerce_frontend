# Auth0 Integration Setup

This guide will help you set up Auth0 authentication for your AI Mirror application.

## Prerequisites

1. Auth0 Account (create one at [auth0.com](https://auth0.com))
2. Node.js and npm installed
3. Your AI Mirror application running

## Auth0 Dashboard Setup

### Step 1: Create Application

1. Go to [Auth0 Dashboard](https://manage.auth0.com/)
2. Click "Applications" → "Create Application"
3. Choose "Single Page Application" (SPA)
4. Name it "AI Mirror App"

### Step 2: Configure Application Settings

In your Auth0 application settings:

1. **Allowed Callback URLs**: Add your development and production URLs
   ```
   http://localhost:5174, https://yourdomain.com
   ```

2. **Allowed Logout URLs**: Add your development and production URLs
   ```
   http://localhost:5174, https://yourdomain.com
   ```

3. **Allowed Web Origins**: Add your development and production URLs
   ```
   http://localhost:5174, https://yourdomain.com
   ```

4. **Allowed Origins (CORS)**: Add your development and production URLs
   ```
   http://localhost:5174, https://yourdomain.com
   ```

### Step 3: Get Your Configuration

From your Auth0 application settings, copy:
- **Domain** (e.g., `your-domain.auth0.com`)
- **Client ID** (e.g., `abc123xyz789`)

## Environment Configuration

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```

2. Update your `.env` file with your Auth0 credentials:
   ```env
   VITE_AUTH0_DOMAIN=your-domain.auth0.com
   VITE_AUTH0_CLIENT_ID=your-client-id
   VITE_AUTH0_AUDIENCE=your-api-audience-optional
   ```

## API Setup (Optional)

If you want to use Auth0 for API authentication:

1. Create an API in Auth0 Dashboard
2. Set the API identifier as `VITE_AUTH0_AUDIENCE` in your `.env`
3. Configure your backend to validate Auth0 JWT tokens

## Testing the Integration

1. Start your development server:
   ```bash
   npm run dev
   ```

2. Navigate to `http://localhost:5174`

3. Click the user account icon in the nav header or sidebar

4. Click "Login with Auth0" - you should be redirected to Auth0 login

5. After successful login, you'll be redirected back to your app

## User Profile Management

The application automatically:
- Syncs Auth0 user data with your user context
- Creates user profiles in your backend API
- Handles logout and token management

## Features Included

- ✅ Auth0 Login/Logout
- ✅ User Profile Management
- ✅ Protected Routes (ready for implementation)
- ✅ API Token Management
- ✅ User Context Synchronization
- ✅ Error Handling

## Troubleshooting

### Common Issues:

1. **Configuration Error**: Check that your `.env` file has correct values
2. **CORS Issues**: Ensure all URLs are added to Auth0 application settings
3. **Token Issues**: Check that your API audience is correct

### Debug Mode:

Enable Auth0 debug mode by adding to your `.env`:
```env
VITE_AUTH0_DEBUG=true
```

## Production Deployment

1. Update your Auth0 application settings with production URLs
2. Set environment variables in your production environment
3. Ensure HTTPS is enabled for production

## Next Steps

- Implement role-based access control
- Add social login providers
- Configure custom login UI
- Set up user metadata management
