import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";
import { PageSkeleton } from "./components/site/PageSkeleton";

export const getRouter = () => {
  const queryClient = new QueryClient();

  const router = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    // Stale-while-revalidate: page data stays fresh for 1 minute. After that,
    // going back to a page shows the saved data at once and refreshes it in the
    // background.
    defaultStaleTime: 60_000,
    defaultPreload: "intent",
    defaultPreloadStaleTime: 60_000,
    // Skeleton appears only if a page takes longer than 300 ms, and then stays
    // at least 300 ms so it doesn't flicker.
    defaultPendingComponent: PageSkeleton,
    defaultPendingMs: 300,
    defaultPendingMinMs: 300,
    // Short cross-fade between pages in browsers that support it.
    defaultViewTransition: true,
  });

  return router;
};
