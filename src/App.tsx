import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { ThemeProvider } from "next-themes";
import Layout from "@/components/Layout";
import { routes } from "@/routes";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 30, // 30 min: keeps us under GitHub's unauthenticated rate limit
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

/**
 * The router is supplied outside: BrowserRouter in main.tsx, StaticRouter in
 * entry-server.tsx. No Suspense around the routes on purpose: navigations are
 * transitions, so the old page stays up until the next one has loaded.
 */
const App = ({ helmetContext }: { helmetContext?: Record<string, unknown> }) => (
  <HelmetProvider context={helmetContext}>
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <QueryClientProvider client={queryClient}>
        <Layout>
          <Routes>
            {routes.map(({ path, Page }) => (
              <Route key={path} path={path} element={<Page />} />
            ))}
          </Routes>
        </Layout>
      </QueryClientProvider>
    </ThemeProvider>
  </HelmetProvider>
);

export default App;
