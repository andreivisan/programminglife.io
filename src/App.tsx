import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Layout, ScrollManager } from "@/components/Layout";
import Home from "./pages/Home";
import Blog from "./pages/Blog";
import Resume from "./pages/Resume";
import NotFound from "./pages/NotFound";

const BlogPost = lazy(() => import("./pages/BlogPost"));

function RouteFallback() {
  return (
    <div className="py-24 bg-paper">
      <div className="container max-w-3xl">
        <div className="neo-card p-8 bg-surface font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
          Loading essay...
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <Layout>
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="/resume" element={<Resume />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </Layout>
    </BrowserRouter>
  );
}
