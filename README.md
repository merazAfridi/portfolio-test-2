- **Framework**: [Next.js 15](https://nextjs.org/) with App Router
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [shadcn/ui](https://ui.shadcn.com/) (Radix UI primitives)
- **Forms**: [React Hook Form](https://react-hook-form.com/) with [Zod](https://zod.dev/) validation
- **Icons**: [Lucide React](https://lucide.dev/)



##  Deployment
### Deploy on Vercel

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

## Customization

### Update My Personal Info
Edit the files in `src/lib/placeholder-data.ts` to update:
- Projects
- Skills
- Personal information
