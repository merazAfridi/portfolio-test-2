# Deployment Guide

## Deploying to Vercel

### Prerequisites
- A GitHub account
- A Vercel account (sign up at [vercel.com](https://vercel.com))

### Step 1: Push to GitHub

```bash
# Initialize git (if not already initialized)
git init

# Add all files
git add .

# Commit your changes
git commit -m "Initial commit: Clean portfolio for deployment"

# Add your remote repository
git remote add origin <your-github-repo-url>

# Push to GitHub
git push -u origin main
```

### Step 2: Deploy to Vercel

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click "Add New Project"
3. Import your GitHub repository
4. Vercel will automatically detect Next.js settings
5. Click "Deploy"

### Step 3: Configure Contact Form (Optional)

The contact form currently logs to console. To enable email functionality:

#### Option A: Using Resend (Recommended)

1. **Sign up for Resend**
   - Go to [resend.com](https://resend.com)
   - Sign up for a free account (100 emails/day free)

2. **Get your API Key**
   - Navigate to API Keys in your Resend dashboard
   - Create a new API key
   - Copy the key

3. **Add Environment Variables in Vercel**
   - Go to your project in Vercel
   - Navigate to Settings → Environment Variables
   - Add:
     - `RESEND_API_KEY`: Your Resend API key
     - `CONTACT_EMAIL`: Your email address

4. **Install Resend package**
   ```bash
   npm install resend
   ```

5. **Uncomment the Resend code in `src/app/actions.ts`**
   - Open `src/app/actions.ts`
   - Uncomment the Resend email sending code
   - Comment out or remove the console.log fallback

6. **Redeploy**
   - Push changes to GitHub
   - Vercel will automatically redeploy

#### Option B: Using Nodemailer (SMTP)

If you prefer to use your own email service:

```bash
npm install nodemailer
```

Then update `src/app/actions.ts` to use Nodemailer with your SMTP settings.

#### Option C: Using Formspree or Getform

For a simpler solution without backend setup:

1. Sign up at [formspree.io](https://formspree.io) or [getform.io](https://getform.io)
2. Get your form endpoint
3. Update the contact form to POST directly to their API

### Step 4: Custom Domain (Optional)

1. Go to your project settings in Vercel
2. Click on "Domains"
3. Add your custom domain
4. Update your domain's DNS settings as instructed by Vercel

## Troubleshooting

### Build Fails
- Check the build logs in Vercel dashboard
- Ensure all dependencies are in `package.json`
- Run `npm run build` locally to test

### Contact Form Not Working
- Check that environment variables are set correctly
- Verify API keys are valid
- Check function logs in Vercel dashboard

### Images Not Loading
- Ensure images are in the `public/` directory
- Check file paths are correct
- Verify images are pushed to GitHub

## Environment Variables Reference

| Variable | Description | Required |
|----------|-------------|----------|
| `RESEND_API_KEY` | API key from Resend for email sending | Optional |
| `CONTACT_EMAIL` | Your email address to receive contact form submissions | Optional |

## Performance Optimization

Your site is already optimized with:
- ✅ Next.js Image optimization
- ✅ Automatic code splitting
- ✅ Static generation where possible
- ✅ Turbopack for fast development builds

For additional performance:
- Add proper `alt` tags to all images
- Optimize image file sizes before uploading
- Consider using WebP format for images

## Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Vercel Documentation](https://vercel.com/docs)
- [Resend Documentation](https://resend.com/docs)

