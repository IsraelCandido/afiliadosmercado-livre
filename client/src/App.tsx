import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import Catalog from "./pages/Catalog";
import ProductDetail from "./pages/ProductDetail";
import Category from "./pages/Category";
import AdminDashboard from "./pages/admin/Dashboard";
import AdminProducts from "./pages/admin/Products";
import AdminCategories from "./pages/admin/Categories";
import AdminBanners from "./pages/admin/Banners";
import AdminReports from "./pages/admin/Reports";
import AffiliateArea from "./pages/affiliate/Area";

function Router() {
  return (
    <Switch>
      {/* Public Pages */}
      <Route path={"/"} component={Home} />
      <Route path={"/catalogo"} component={Catalog} />
      <Route path={"/produto/:id"} component={ProductDetail} />
      <Route path={"/categoria/:slug"} component={Category} />

      {/* Admin Pages */}
      <Route path={"/admin"} component={AdminDashboard} />
      <Route path={"/admin/produtos"} component={AdminProducts} />
      <Route path={"/admin/categorias"} component={AdminCategories} />
      <Route path={"/admin/banners"} component={AdminBanners} />
      <Route path={"/admin/relatorios"} component={AdminReports} />

      {/* Affiliate Pages */}
      <Route path={"/affiliate"} component={AffiliateArea} />

      {/* Error Pages */}
      <Route path={"/404"} component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
