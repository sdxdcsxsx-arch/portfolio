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

- Use `strict: true` in tsconfig.json
- Avoid `any` type instead use `unknown` when type is uncertain
- Leverage TypeScript utility types: `Partial<T>`, `Pick<T>`, `Omit<T>`, `Record<K,T>`
- Create type guards for runtime type checking:
  ```typescript
  function isOcrResultType(value: unknown): value is OcrResultType {
    return Object.values(OcrResultType).includes(value as OcrResultType);
  }
  ```
- always create functions with typesafe parameters

```typescript
interface DocumentPreviewCardParams {
  title: string;
  description: string;
  confidence: number;
}
function DocumentPreviewCard({
  title,
  description,
  confidence,
}: DocumentPreviewCardParams) {}
```

- Use discriminated unions for state management:
  ```typescript
  type OcrProcessState =
    | { status: "idle" }
    | { status: "processing" }
    | { status: "error"; error: Error }
    | { status: "success"; data: OcrResult };
  ```

### Server Actions using TanStack Query

- Define server actions in dedicated files within the `app/actions` directory
- Use TypeScript for type-safe server actions and response types
- Implement TanStack Query's `useMutation` for client-side interaction
- Follow this pattern for type-safe server actions:

  ```typescript
  // app/actions/ocr-actions.ts
  "use server";

  import { z } from "zod";
  import { db } from "@/lib/db";

  // Define response types using discriminated unions
  export type OcrActionResponse<T = unknown> =
    | { status: "success"; data: T }
    | { status: "error"; error: string };

  // Define validation schema
  const UploadDocumentSchema = z.object({
    id: z.string().optional(),
    name: z.string().min(1).max(100),
    fileUrl: z.string().url(),
    language: z.string().default("eng"),
    enhanceImage: z.boolean().default(false),
    confidenceThreshold: z.number().min(0).max(100).default(80),
    pageRange: z.string().optional(),
  });

  // Type-safe server action
  export async function uploadDocument(
    data: z.infer<typeof UploadDocumentSchema>
  ): Promise<OcrActionResponse<Document>> {
    try {
      // Validate input
      const validated = UploadDocumentSchema.parse(data);

      // OCR processing would happen here
      // ...processing logic...

      // Database operation
      const document = await db.document.create({
        data: {
          name: validated.name,
          fileUrl: validated.fileUrl,
          language: validated.language,
          status: "PROCESSED",
          userId: "current-user-id", // In production, get from auth
        },
      });

      return { status: "success", data: document };
    } catch (error) {
      console.error("Document processing failed:", error);

      if (error instanceof z.ZodError) {
        return {
          status: "error",
          error: `Validation error: ${error.errors
            .map((e) => e.message)
            .join(", ")}`,
        };
      }

      return { status: "error", error: "Failed to process document" };
    }
  }
  ```

- Client-side implementation with TanStack Query:

  ```typescript
  // components/features/ocr/process-document-form.tsx
  "use client";

  import { useMutation, useQueryClient } from "@tanstack/react-query";
  import { uploadDocument } from "@/app/actions/ocr-actions";
  import { useForm } from "react-hook-form";
  import { zodResolver } from "@hookform/resolvers/zod";
  import { z } from "zod";
  import { toast } from "@/components/ui/toast";

  // Match the schema used in server action
  const formSchema = z.object({
    name: z.string().min(1, "Document name is required").max(100),
    fileUrl: z.string().url("Valid file URL is required"),
    language: z.string().default("eng"),
    enhanceImage: z.boolean().default(false),
    confidenceThreshold: z.number().min(0).max(100).default(80),
    pageRange: z.string().optional(),
  });

  type FormValues = z.infer<typeof formSchema>;

  export function UploadDocumentForm() {
    const queryClient = useQueryClient();
    const form = useForm<FormValues>({
      resolver: zodResolver(formSchema),
      defaultValues: {
        name: "",
        fileUrl: "",
        language: "eng",
        enhanceImage: false,
        confidenceThreshold: 80,
      },
    });

    // Setup mutation with proper typing
    const mutation = useMutation({
      mutationFn: processDocument,
      onSuccess: (data) => {
        if (data.status === "success") {
          // Invalidate queries to refetch data
          queryClient.invalidateQueries({ queryKey: ["documents"] });
          toast.success("Document processed successfully");
        } else {
          // Handle validation or other expected errors
          toast.error(data.error);
        }
      },
      onError: (error: Error) => {
        // Handle unexpected errors
        console.error("OCR processing error:", error);
        toast.error("An unexpected error occurred during processing");
      },
    });

    const onSubmit = (values: FormValues) => {
      mutation.mutate(values);
    };

    return (
      <form onSubmit={form.handleSubmit(onSubmit)}>
        {/* Form fields... */}
        <button type="submit" disabled={mutation.isPending}>
          {mutation.isPending ? "Processing..." : "Process Document"}
        </button>

        {mutation.isError && (
          <div className="text-red-500">
            {mutation.error.message || "An error occurred"}
          </div>
        )}
      </form>
    );
  }
  ```

- Type guard for response handling as client side utility:

  ```typescript
  // Type guard to check successful response
  function isSuccessResponse<T>(
    response: OcrActionResponse<T>
  ): response is { status: "success"; data: T } {
    return response.status === "success";
  }

  // Usage example in a component or hook
  import { isSuccessResponse, isErrorResponse } from "@/lib/response-utils";
  import { processServerAction } from "@/app/actions/sample-actions";

  const handleSubmit = async (formData) => {
    const result = await processServerAction(formData);

    if (isSuccessResponse(result)) {
      // TypeScript knows result.data is available here
      router.push(`/path/${result.data.id}`);
    } else {
      // TypeScript knows result.error is available here
      setError(result.error);
      // or throw new Error(result.error);
    }
  };
  ```

- Error handling with TanStack Query's error boundaries:

  ```typescript
  import { QueryErrorResetBoundary } from "@tanstack/react-query";
  import { ErrorBoundary } from "react-error-boundary";

  function DocumentProcessingPage() {
    return (
      <QueryErrorResetBoundary>
        {({ reset }) => (
          <ErrorBoundary
            onReset={reset}
            fallbackRender={({ error, resetErrorBoundary }) => (
              <div className="error-container">
                <h2>Something went wrong during OCR processing!</h2>
                <pre>{error.message}</pre>
                <button onClick={() => resetErrorBoundary()}>Try again</button>
              </div>
            )}
          >
            <DocumentProcessingContent />
          </ErrorBoundary>
        )}
      </QueryErrorResetBoundary>
    );
  }
  ```

### Form Implementation

- Use `react-hook-form` with zod validation for OCR processing forms
- Implement controlled inputs with immediate feedback for OCR parameters
- Persist form state during navigation between document pages
- Add auto-save functionality for document editing sessions
- Example pattern for OCR processing form:

  ```typescript
  interface OcrProcessFormValues {
    documentName: string;
    ocrLanguage: string;
    confidenceThreshold: number;
    enhanceImage: boolean;
    pageSelection: "all" | "custom";
    customPageRange?: string;
    // other OCR-specific fields...
  }

  const ocrProcessFormSchema = z.object({
    documentName: z.string().min(1, "Document name is required").max(100),
    ocrLanguage: z.string().min(1, "OCR language is required").default("eng"),
    confidenceThreshold: z.number().min(0).max(100).default(80),
    enhanceImage: z.boolean().default(false),
    pageSelection: z.enum(["all", "custom"]).default("all"),
    customPageRange: z
      .string()
      .optional()
      .refine((val) => !val || /^(\d+)(-\d+)?(,\s*\d+(-\d+)?)*$/.test(val), {
        message: "Invalid page range format (e.g. 1-3,5,7-9)",
      }),
    // other validations...
  });

  function OcrProcessForm() {
    const form = useForm<OcrProcessFormValues>({
      resolver: zodResolver(ocrProcessFormSchema),
      defaultValues: {
        documentName: "",
        ocrLanguage: "eng",
        confidenceThreshold: 80,
        enhanceImage: false,
        pageSelection: "all",
      },
    });

    // Form implementation with OCR-specific logic...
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
  - Mobile (< 640px): Single column, collapsible sections
  - Tablet (640px - 1024px): Two columns, sidebar navigation
  - Desktop (> 1024px): Three columns, full dashboard view
- Touch targets minimum 44×44 pixels on mobile
- Swipe gestures for common actions on mobile

### Error Handling

- Form validation errors with field-level feedback
- API error responses with typed error objects:

  ```typescript
  // Define error types
  type ApiError =
    | { code: "UNAUTHORIZED"; message: string }
    | {
        code: "VALIDATION_ERROR";
        message: string;
        fields: Record<string, string>;
      }
    | { code: "SERVER_ERROR"; message: string };

  // Type-safe error handling
  try {
    const data = await apiCall();
    // Handle success
  } catch (error) {
    if (isApiError(error)) {
      switch (error.code) {
        case "UNAUTHORIZED":
          // Handle unauthorized
          break;
        case "VALIDATION_ERROR":
          // Handle validation errors with field specificity
          break;
        case "SERVER_ERROR":
          // Handle server error
          break;
      }
    }
  }
  ```

- Global error boundary components
- Fallback UI components for each major feature
- Offline detection and data synchronization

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
- Image optimization with Next/Image
- Incremental Static Regeneration where applicable
- Memoization of expensive calculations
- Virtualized lists for large datasets
- Optimistic UI updates for immediate feedback
- Minimum contrast ratio of 4.5:1 for text