# Copilot Instructions for Professional Portfolio Website

## Project Overview

This is a modern, responsive professional portfolio website built with NextJS that showcases personal brand, skills, and professional achievements. The portfolio is designed to create a compelling digital presence for career advancement and professional networking.

### Key Features

- **Interactive Hero Section**: Dynamic introduction with professional headshot and animated elements
- **Skills & Expertise Showcase**: Visual representation of technical skills with proficiency indicators
- **Project Portfolio**: Detailed case studies with live demos, code repositories, and impact metrics
- **Professional Experience Timeline**: Interactive career journey with achievements and responsibilities
- **Educational Background**: Academic credentials, certifications, and continuous learning
- **Blog/Articles Section**: Technical writing and thought leadership content
- **Contact & Networking**: Multiple contact methods and social media integration
- **Resume/CV Download**: PDF generation with current information
- **Testimonials & Recommendations**: Client and colleague endorsements
- **Dark/Light Theme Support**: User preference-based theme switching

The website emphasizes performance, accessibility, and SEO optimization to ensure maximum visibility and professional impact.

Basic Next.js app structure created using:

```sh
npx create-next-app@latest . --typescript --tailwind --eslint --app --use-pnpm
```

## Technical Stack

### Core Technologies

- **Frontend Framework**: NextJS 14+ with App Router architecture for optimal performance and SEO
- **Language**: TypeScript 5.0+ (strict mode enabled) for type safety and better developer experience
- **Styling**: Tailwind CSS 3.3+ with custom design system and theme configuration
- **Content Management**: MDX for blog posts and case studies with front matter support
- **Form Management**: react-hook-form v7+ with zod validation for contact forms and interactions
- **Theme Management**: next-themes for seamless dark/light mode switching
- **UI Component Library**: Shadcn/ui for consistent, accessible design components
- **Animation Library**: Framer Motion for smooth, professional animations and transitions
- **Icon Library**: Lucide React for consistent iconography
- **State Management**: React Context API and Zustand for client-side state
- **Analytics**: Google Analytics 4 or Vercel Analytics for visitor tracking and insights
- **SEO Optimization**: next-seo for comprehensive meta tags and structured data

### Optional Integrations

- **CMS**: Contentful, Sanity, or Strapi for dynamic content management (if needed)
- **Email Service**: EmailJS or Resend for contact form submissions
- **Database**: Prisma with PostgreSQL for visitor analytics or blog comments (if dynamic features needed)
- **Authentication**: NextAuth.js for admin panel access (if CMS integration required)

## Architecture

### Folder Structure

```
portfolio/
├── app/                          # App Router routes and layouts
│   ├── (sections)/              # Route groups for main sections
│   │   ├── about/               # About page with detailed bio
│   │   ├── projects/            # Project showcase and case studies
│   │   ├── experience/          # Professional experience timeline
│   │   ├── skills/              # Skills and expertise showcase
│   │   ├── blog/                # Blog posts and articles
│   │   └── contact/             # Contact information and form
│   ├── api/                     # API routes for form submissions and analytics
│   ├── globals.css              # Global styles and Tailwind imports
│   ├── layout.tsx               # Root layout with navigation and footer
│   ├── page.tsx                 # Homepage with hero section
│   └── sitemap.ts               # Dynamic sitemap generation
├── components/                   # React components
│   ├── ui/                      # Reusable UI components (shadcn/ui)
│   ├── sections/                # Page section components
│   │   ├── hero/                # Hero section with introduction
│   │   ├── about/               # About section components
│   │   ├── projects/            # Project showcase components
│   │   ├── skills/              # Skills visualization components
│   │   ├── experience/          # Experience timeline components
│   │   ├── testimonials/        # Testimonials and recommendations
│   │   └── contact/             # Contact form and information
│   ├── layout/                  # Layout components
│   │   ├── navigation/          # Navigation bar and mobile menu
│   │   ├── footer/              # Footer with links and social media
│   │   └── theme-toggle/        # Dark/light theme switcher
│   └── common/                  # Common utility components
├── content/                     # Content files
│   ├── projects/                # Project case studies (MDX)
│   ├── blog/                    # Blog posts (MDX)
│   ├── experience/              # Experience data (JSON/TypeScript)
│   └── skills/                  # Skills and technologies data
├── lib/                         # Utility functions and configurations
│   ├── utils.ts                 # General utility functions
│   ├── constants.ts             # App constants and configuration
│   ├── validations.ts           # Zod schemas for form validation
│   └── metadata.ts              # SEO metadata helpers
├── types/                       # TypeScript type definitions
│   ├── portfolio.ts             # Portfolio-specific types
│   ├── content.ts               # Content and MDX types
│   └── common.ts                # Common utility types
├── hooks/                       # Custom React hooks
│   ├── use-scroll-progress.ts   # Scroll progress tracking
│   ├── use-intersection.ts      # Intersection observer hook
│   └── use-theme.ts             # Theme management hook
├── config/                      # Configuration files
│   ├── site.ts                  # Site metadata and configuration
│   ├── navigation.ts            # Navigation structure
│   └── social.ts                # Social media links and contact info
├── public/                      # Static assets
│   ├── images/                  # Profile photos, project screenshots
│   ├── icons/                   # Favicons and app icons
│   ├── documents/               # Resume/CV files
│   └── projects/                # Project-related media
└── styles/                      # Additional stylesheets
    ├── components.css           # Component-specific styles
    └── animations.css           # Custom animation definitions
```

### Development Requirements

- ESLint with typescript-eslint plugin for code quality
- Prettier for consistent code formatting
- Prefer component composition and small, reusable components
- Husky for git hooks and pre-commit validation
- Jest and React Testing Library for component testing
- Lighthouse CI for performance and accessibility auditing

### Content Strategy

- **Personal Branding**: Consistent voice, tone, and visual identity throughout
- **SEO Optimization**: Meta tags, structured data, and semantic HTML
- **Performance First**: Optimized images, lazy loading, and efficient rendering
- **Accessibility**: WCAG 2.1 AA compliance with keyboard navigation and screen reader support
- **Mobile-First Design**: Responsive layouts optimized for all device sizes
- **Progressive Enhancement**: Core functionality works without JavaScript

## TypeScript Best Practices

### Type Safety

- Use `strict: true` in tsconfig.json for maximum type safety
- Avoid `any` type; use `unknown` when type is uncertain
- Leverage TypeScript utility types: `Partial<T>`, `Pick<T>`, `Omit<T>`, `Record<K,T>`
- Create type guards for runtime type checking:
  ```typescript
  function isValidProject(value: unknown): value is Project {
    return typeof value === 'object' && value !== null && 'title' in value;
  }
  ```
- Always create functions with type-safe parameters:

```typescript
interface ProjectCardProps {
  title: string;
  description: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  imageUrl: string;
}

function ProjectCard({
  title,
  description,
  technologies,
  liveUrl,
  githubUrl,
  imageUrl,
}: ProjectCardProps) {
  // Component implementation
}
```

- Use discriminated unions for state management:
  ```typescript
  type ContactFormState =
    | { status: "idle" }
    | { status: "submitting" }
    | { status: "error"; error: string }
    | { status: "success"; message: string };
  ```

### Server Actions using TanStack Query

- Define server actions in dedicated files within the `app/actions` directory
- Use TypeScript for type-safe server actions and response types
- Implement TanStack Query's `useMutation` for client-side interaction
- Follow this pattern for type-safe server actions:

  ```typescript
  // app/actions/contact-actions.ts
  "use server";

  import { z } from "zod";
  import { sendEmail } from "@/lib/email";

  // Define response types using discriminated unions
  export type ContactActionResponse<T = unknown> =
    | { status: "success"; data: T }
    | { status: "error"; error: string };

  // Define validation schema
  const ContactFormSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters").max(100),
    email: z.string().email("Please enter a valid email address"),
    subject: z.string().min(5, "Subject must be at least 5 characters").max(200),
    message: z.string().min(10, "Message must be at least 10 characters").max(1000),
    company: z.string().optional(),
  });

  // Type-safe server action
  export async function submitContactForm(
    data: z.infer<typeof ContactFormSchema>
  ): Promise<ContactActionResponse<{ messageId: string }>> {
    try {
      // Validate input
      const validated = ContactFormSchema.parse(data);

      // Send email
      const messageId = await sendEmail({
        to: "your-email@example.com",
        subject: `Portfolio Contact: ${validated.subject}`,
        html: `
          <h2>New Contact Form Submission</h2>
          <p><strong>Name:</strong> ${validated.name}</p>
          <p><strong>Email:</strong> ${validated.email}</p>
          <p><strong>Company:</strong> ${validated.company || 'Not provided'}</p>
          <p><strong>Subject:</strong> ${validated.subject}</p>
          <p><strong>Message:</strong></p>
          <p>${validated.message}</p>
        `,
      });

      return { status: "success", data: { messageId } };
    } catch (error) {
      console.error("Contact form submission failed:", error);

      if (error instanceof z.ZodError) {
        return {
          status: "error",
          error: `Validation error: ${error.errors
            .map((e) => e.message)
            .join(", ")}`,
        };
      }

      return { status: "error", error: "Failed to send message. Please try again." };
    }
  }
  ```

- Client-side implementation with TanStack Query:

  ```typescript
  // components/sections/contact/contact-form.tsx
  "use client";

  import { useMutation } from "@tanstack/react-query";
  import { submitContactForm } from "@/app/actions/contact-actions";
  import { useForm } from "react-hook-form";
  import { zodResolver } from "@hookform/resolvers/zod";
  import { z } from "zod";
  import { toast } from "@/components/ui/use-toast";

  // Match the schema used in server action
  const formSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters").max(100),
    email: z.string().email("Please enter a valid email address"),
    subject: z.string().min(5, "Subject must be at least 5 characters").max(200),
    message: z.string().min(10, "Message must be at least 10 characters").max(1000),
    company: z.string().optional(),
  });

  type FormValues = z.infer<typeof formSchema>;

  export function ContactForm() {
    const form = useForm<FormValues>({
      resolver: zodResolver(formSchema),
      defaultValues: {
        name: "",
        email: "",
        subject: "",
        message: "",
        company: "",
      },
    });

    // Setup mutation with proper typing
    const mutation = useMutation({
      mutationFn: submitContactForm,
      onSuccess: (data) => {
        if (data.status === "success") {
          toast({
            title: "Message sent successfully!",
            description: "Thank you for reaching out. I'll get back to you soon.",
          });
          form.reset();
        } else {
          toast({
            title: "Error",
            description: data.error,
            variant: "destructive",
          });
        }
      },
      onError: (error: Error) => {
        console.error("Contact form error:", error);
        toast({
          title: "Error",
          description: "An unexpected error occurred. Please try again.",
          variant: "destructive",
        });
      },
    });

    const onSubmit = (values: FormValues) => {
      mutation.mutate(values);
    };

    return (
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        {/* Form fields implementation */}
        <button 
          type="submit" 
          disabled={mutation.isPending}
          className="w-full bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
        >
          {mutation.isPending ? "Sending..." : "Send Message"}
        </button>
      </form>
    );
  }
  ```

- Type guard for response handling as client side utility:

  ```typescript
  // lib/response-utils.ts
  export function isSuccessResponse<T>(
    response: ContactActionResponse<T>
  ): response is { status: "success"; data: T } {
    return response.status === "success";
  }

  export function isErrorResponse<T>(
    response: ContactActionResponse<T>
  ): response is { status: "error"; error: string } {
    return response.status === "error";
  }

  // Usage example in a component or hook
  import { isSuccessResponse } from "@/lib/response-utils";
  import { submitContactForm } from "@/app/actions/contact-actions";

  const handleSubmit = async (formData: ContactFormData) => {
    const result = await submitContactForm(formData);

    if (isSuccessResponse(result)) {
      // TypeScript knows result.data is available here
      showSuccessMessage(result.data.messageId);
    } else {
      // TypeScript knows result.error is available here
      showErrorMessage(result.error);
    }
  };
  ```

### Form Implementation

- Use `react-hook-form` with zod validation for contact forms and newsletter subscriptions
- Implement controlled inputs with immediate feedback for user interactions
- Persist form state during navigation between sections
- Add auto-save functionality for blog comment drafts
- Example pattern for contact form:

  ```typescript
  interface ContactFormValues {
    name: string;
    email: string;
    subject: string;
    message: string;
    company?: string;
    projectBudget?: "under-10k" | "10k-25k" | "25k-50k" | "50k-plus";
    timeline?: "asap" | "1-3-months" | "3-6-months" | "flexible";
    services: Array<"web-development" | "consulting" | "design" | "maintenance">;
  }

  const contactFormSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters").max(100),
    email: z.string().email("Please enter a valid email address"),
    subject: z.string().min(5, "Subject must be at least 5 characters").max(200),
    message: z.string().min(10, "Message must be at least 10 characters").max(1000),
    company: z.string().max(100).optional(),
    projectBudget: z.enum(["under-10k", "10k-25k", "25k-50k", "50k-plus"]).optional(),
    timeline: z.enum(["asap", "1-3-months", "3-6-months", "flexible"]).optional(),
    services: z.array(z.enum(["web-development", "consulting", "design", "maintenance"])).min(1, "Please select at least one service"),
  });

  function ContactForm() {
    const form = useForm<ContactFormValues>({
      resolver: zodResolver(contactFormSchema),
      defaultValues: {
        name: "",
        email: "",
        subject: "",
        message: "",
        company: "",
        services: [],
      },
    });

    // Form implementation with portfolio-specific logic...
  }
  ```

### React/NextJS Performance Optimization

- Avoid unnecessary re-renders:

  ```typescript
  // Use memo for expensive calculations
  const memoizedValue = useMemo(() => computeExpensiveValue(a, b), [a, b]);

  // Use useCallback for functions passed as props
  const memoizedCallback = useCallback(() => {
    doSomething(count);
  }, [count]);

  // Use memo for components that render often
  const MemoizedComponent = memo(MyComponent);
  ```

- Implement proper key strategies for lists:

  ```typescript
  // Good: Using unique IDs
  {
    items.map((item) => <ListItem key={item.id} {...item} />);
  }

  // Bad: Using index as key when list order changes
  {
    items.map((item, index) => <ListItem key={index} {...item} />);
  }
  ```

- Implement debouncing for search inputs and frequent events:

  ```typescript
  function useDebounce<T>(value: T, delay: number): T {
    const [debouncedValue, setDebouncedValue] = useState<T>(value);

    useEffect(() => {
      const handler = setTimeout(() => {
        setDebouncedValue(value);
      }, delay);

      return () => {
        clearTimeout(handler);
      };
    }, [value, delay]);

    return debouncedValue;
  }
  ```

### Responsive Design Specifications

- Mobile-first approach using Tailwind breakpoints
- Layouts:
  - Mobile (< 640px): Single column, collapsible navigation, stack-based content
  - Tablet (640px - 1024px): Two columns, sidebar navigation, card-based layouts
  - Desktop (> 1024px): Multi-column layouts, full-width hero sections, grid-based showcases
- Touch targets minimum 44×44 pixels on mobile
- Swipe gestures for project galleries and testimonials on mobile
- Smooth scrolling navigation between sections

### Error Handling

- Form validation errors with field-level feedback
- Contact form submission status with clear success/error messaging
- Graceful degradation for JavaScript-disabled browsers
- API error responses with typed error objects:

  ```typescript
  // Define error types for portfolio features
  type PortfolioApiError =
    | { code: "CONTACT_FORM_ERROR"; message: string }
    | {
        code: "VALIDATION_ERROR";
        message: string;
        fields: Record<string, string>;
      }
    | { code: "EMAIL_SERVICE_ERROR"; message: string }
    | { code: "RATE_LIMIT_ERROR"; message: string; retryAfter: number };

  // Type-safe error handling for contact forms
  try {
    const result = await submitContactForm(formData);
    // Handle success
  } catch (error) {
    if (isPortfolioApiError(error)) {
      switch (error.code) {
        case "CONTACT_FORM_ERROR":
          showErrorMessage("Failed to send message. Please try again.");
          break;
        case "VALIDATION_ERROR":
          // Handle field-specific validation errors
          Object.entries(error.fields).forEach(([field, message]) => {
            setFieldError(field, message);
          });
          break;
        case "EMAIL_SERVICE_ERROR":
          showErrorMessage("Email service is temporarily unavailable.");
          break;
        case "RATE_LIMIT_ERROR":
          showErrorMessage(`Too many requests. Please wait ${error.retryAfter} seconds.`);
          break;
      }
    }
  }
  ```

- Global error boundary components for section-specific failures
- Fallback UI components for each major portfolio section
- Loading states and skeleton components for smooth user experience

### Accessibility Requirements

- WCAG 2.1 AA compliance target
- Semantic HTML structure throughout
- ARIA attributes for all interactive elements
- Focus management for modals and dialogs
- Keyboard navigation support (tab order, shortcuts)
- Minimum contrast ratio of 4.5:1 for all text
- Screen reader compatible components

## Performance Optimization

- Component code splitting with dynamic imports
- Image optimization with Next/Image for project screenshots and profile photos
- Incremental Static Regeneration for blog posts and project updates
- Memoization of expensive calculations for skill visualizations
- Virtualized lists for large project portfolios
- Optimistic UI updates for contact form submissions
- Preloading critical assets and fonts for improved Core Web Vitals
- Lazy loading for non-critical sections below the fold