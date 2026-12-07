import { safeJsonLd } from "../lib/json-ld";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SiteNav } from "../components/site/SiteNav";
import { SiteFooter } from "../components/site/SiteFooter";
import { Chatbot } from "../components/site/Chatbot";
import { BackToTop } from "../components/site/BackToTop";
import { CookieBanner } from "../components/site/CookieBanner";
import {
  OG_IMAGE,
  OG_IMAGE_ALT,
  OG_IMAGE_HEIGHT,
  OG_IMAGE_WIDTH,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_STRAPLINE,
  SITE_SHORT_NAME,
  SITE_URL,
  FOUNDER_NAME,
  LINKEDIN_URL,
  YOUTUBE_URL,
  CONTACT_EMAIL,
  BUSINESS_PHONE,
  BUSINESS_ADDRESS,
  BUSINESS_PROFILE_URL,
} from "../lib/site";

const DEFAULT_TITLE = `${SITE_NAME} | ${SITE_STRAPLINE}`;

const SITE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      // The Review itself. A ProfessionalService is an Organization with a
      // physical location, so Google can match it to the Google Business Profile.
      // One entry only: articles name this "#org" as their publisher.
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#org`,
      name: SITE_NAME,
      alternateName: ["The Bere Review", "The Reviewer"],
      url: `${SITE_URL}/`,
      logo: OG_IMAGE,
      image: OG_IMAGE,
      email: CONTACT_EMAIL,
      telephone: BUSINESS_PHONE,
      address: BUSINESS_ADDRESS,
      areaServed: "IN",
      hasMap: BUSINESS_PROFILE_URL,
      founder: { "@id": `${SITE_URL}/#person` },
      sameAs: [BUSINESS_PROFILE_URL, LINKEDIN_URL, YOUTUBE_URL],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      description: SITE_DESCRIPTION,
      inLanguage: "en-IN",
      publisher: { "@id": `${SITE_URL}/#org` },
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: FOUNDER_NAME,
      alternateName: ["Bere Venu Gopal", "Venu Gopal Bere"],
      jobTitle: "Director, MNR Indo-English High Schools",
      description:
        "Founder & Editor of The Venugopal Bere Educational Review; educational consultant and teacher trainer in Hyderabad.",
      url: `${SITE_URL}/about`,
      image: `${SITE_URL}/author.webp`,
      homeLocation: {
        "@type": "Place",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Hyderabad",
          addressRegion: "Telangana",
          addressCountry: "IN",
        },
      },
      knowsAbout: [
        "Teacher professional development",
        "Instructional leadership",
        "School improvement",
        "NEP 2020",
        "NCF-SE 2023",
      ],
      sameAs: [LINKEDIN_URL, YOUTUBE_URL],
    },
  ],
};

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-serif text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error instanceof Error ? error : new Error(String(error)), {
      boundary: "tanstack_root_error_component",
    });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-serif text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { title: DEFAULT_TITLE },
      { name: "description", content: SITE_DESCRIPTION },
      {
        name: "keywords",
        content:
          "Venugopal Bere, Teacher Professional Development, Educational Leadership, Teacher Education, Professional Learning, Instructional Leadership, NEP 2020, NCF-SE 2023, Competency-Based Education, School Improvement",
      },
      { name: "author", content: "Venugopal Bere" },
      { property: "og:site_name", content: SITE_NAME },
      { property: "og:type", content: "website" },
      { property: "og:title", content: DEFAULT_TITLE },
      { property: "og:description", content: SITE_DESCRIPTION },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:image:width", content: OG_IMAGE_WIDTH },
      { property: "og:image:height", content: OG_IMAGE_HEIGHT },
      { property: "og:image:alt", content: OG_IMAGE_ALT },
      { name: "theme-color", content: "#0b1a3a" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: DEFAULT_TITLE },
      { name: "twitter:description", content: SITE_DESCRIPTION },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", sizes: "any" },
      { rel: "icon", href: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { rel: "icon", href: "/favicon-16x16.png", type: "image/png", sizes: "16x16" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png", sizes: "180x180" },
      { rel: "manifest", href: "/site.webmanifest" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;0,800;1,400&family=Source+Sans+3:wght@300;400;500;600;700&display=swap",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: safeJsonLd(SITE_JSON_LD),
      },
      {
        children: `
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          var c = null; try { c = localStorage.getItem('cookie-consent'); } catch (e) {}
          gtag('consent', 'default', {
            analytics_storage: c === 'granted' ? 'granted' : 'denied',
            ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied'
          });
          window.loadAnalytics = function () {
            if (window.__gaLoaded) return; window.__gaLoaded = true;
            var s = document.createElement('script'); s.async = true;
            s.src = 'https://www.googletagmanager.com/gtag/js?id=G-J9MV5RHR67';
            document.head.appendChild(s);
          };
          if (c === 'granted') window.loadAnalytics();
          gtag('js', new Date());
          var u = new URL(location.href); u.searchParams.delete('preview');
          gtag('config', 'G-J9MV5RHR67', { page_location: u.toString() });
        `,
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <div className="flex min-h-screen flex-col bg-background text-foreground">
        <SiteNav />
        <main className="flex-1">
          <Outlet />
        </main>
        <SiteFooter />
        <Chatbot />
        <BackToTop />
        <CookieBanner />
      </div>
    </QueryClientProvider>
  );
}
