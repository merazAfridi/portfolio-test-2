# Portfolio Website

A modern, responsive portfolio website built with Next.js 15, React 18, TypeScript, and Tailwind CSS. This portfolio showcases projects, skills, and provides an interactive contact form.

## ✨ Features

- **Project Showcase**: Display projects with images, descriptions, and links
- **Skills Overview**: Comprehensive list of technical skills and expertise
- **Interactive Contact Form**: Allow visitors to reach out directly
- **Responsive Design**: Fully responsive across all devices
- **Modern UI**: Built with shadcn/ui components for a polished look
- **Type-Safe**: Full TypeScript implementation
- **Optimized Performance**: Built with Next.js 15 and Turbopack

## 🛠️ Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) with App Router
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [shadcn/ui](https://ui.shadcn.com/) (Radix UI primitives)
- **Forms**: [React Hook Form](https://react-hook-form.com/) with [Zod](https://zod.dev/) validation
- **Icons**: [Lucide React](https://lucide.dev/)

## 📦 Installation

```bash
# Clone the repository
git clone <your-repo-url>

# Navigate to the project directory
cd portfolio-test-main

# Install dependencies
npm install

# Run the development server
npm run dev
```

Open [http://localhost:9002](http://localhost:9002) with your browser to see the result.

## 🚀 Available Scripts

- `npm run dev` - Start the development server on port 9002 with Turbopack
- `npm run build` - Build the application for production
- `npm start` - Start the production server
- `npm run lint` - Run ESLint to check code quality
- `npm run typecheck` - Run TypeScript compiler checks

## 🌐 Deployment

### Deploy on Vercel (Recommended)

The easiest way to deploy this Next.js application is to use the [Vercel Platform](https://vercel.com):

1. Push your code to a Git repository (GitHub, GitLab, or Bitbucket)
2. Import your repository to [Vercel](https://vercel.com/new)
3. Vercel will detect Next.js automatically and configure the build settings
4. Click "Deploy" and your site will be live!

For more details, check out the [Next.js deployment documentation](https://nextjs.org/docs/deployment).

### Environment Variables

If you're using environment variables (e.g., for email services), make sure to add them in your Vercel project settings:

- Go to your project in Vercel
- Navigate to Settings → Environment Variables
- Add your variables there

## 📁 Project Structure

```
portfolio-test-main/
├── public/              # Static assets
│   ├── icons/          # Skill and technology icons
│   └── images/         # Project images and photos
├── src/
│   ├── app/            # Next.js App Router
│   │   ├── actions.ts  # Server actions
│   │   ├── globals.css # Global styles
│   │   ├── layout.tsx  # Root layout
│   │   └── page.tsx    # Home page
│   ├── components/     # React components
│   │   ├── ui/        # shadcn/ui components
│   │   ├── About.tsx
│   │   ├── ContactForm.tsx
│   │   ├── Footer.tsx
│   │   ├── Header.tsx
│   │   ├── Showcases.tsx
│   │   └── Skills.tsx
│   ├── hooks/         # Custom React hooks
│   └── lib/           # Utility functions and types
├── next.config.ts     # Next.js configuration
├── tailwind.config.ts # Tailwind CSS configuration
└── tsconfig.json      # TypeScript configuration
```

## 🎨 Customization

### Update Personal Information

Edit the files in `src/lib/placeholder-data.ts` to update:
- Projects
- Skills
- Personal information

### Modify Styling

- Global styles: `src/app/globals.css`
- Tailwind configuration: `tailwind.config.ts`
- Component-specific styles: Use Tailwind classes in component files

### Add New Components

All UI components from shadcn/ui are located in `src/components/ui/`. You can add more components using:

```bash
npx shadcn-ui@latest add [component-name]
```

## 📝 License

© 2025 - All rights reserved

---

Built with ❤️ using Next.js and TypeScript
