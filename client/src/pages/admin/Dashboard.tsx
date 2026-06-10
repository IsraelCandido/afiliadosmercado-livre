import { useAuth } from "@/_core/hooks/useAuth";
import { useLocation } from "wouter";
import { useEffect } from "react";
import { trpc } from "@/lib/trpc";
import DashboardLayout from "@/components/DashboardLayout";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { ShoppingCart, Package, Tag, Image, TrendingUp, Clock } from "lucide-react";

export default function AdminDashboard() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();

  // Redirect if not admin
  useEffect(() => {
    if (user && user.role !== "admin") {
      setLocation("/");
    }
  }, [user, setLocation]);

  // Fetch data
  const { data: products, isLoading: productsLoading } = trpc.products.list.useQuery({});
  const { data: categories, isLoading: categoriesLoading } = trpc.categories.list.useQuery();
  const { data: banners, isLoading: bannersLoading } = trpc.banners.list.useQuery();
  const { data: flashOffers, isLoading: flashOffersLoading } = trpc.flashOffers.getActive.useQuery();

  // Calculate metrics
  const totalProducts = products?.length || 0;
  const totalCategories = categories?.length || 0;
  const activeBanners = banners?.filter((b) => b.active).length || 0;
  const activeFlashOffers = flashOffers?.length || 0;

  // Mock data for chart
  const chartData = [
    { name: "Seg", cliques: 120 },
    { name: "Ter", cliques: 200 },
    { name: "Qua", cliques: 150 },
    { name: "Qui", cliques: 300 },
    { name: "Sex", cliques: 250 },
    { name: "Sab", cliques: 400 },
    { name: "Dom", cliques: 350 },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground mt-2">
            Bem-vindo ao painel administrativo da OfertaClick
          </p>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Total Products */}
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total de Produtos</p>
                {productsLoading ? (
                  <Skeleton className="h-8 w-12" />
                ) : (
                  <p className="text-3xl font-bold text-foreground">{totalProducts}</p>
                )}
              </div>
              <Package className="text-primary opacity-50" size={32} />
            </div>
          </Card>

          {/* Total Categories */}
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Categorias</p>
                {categoriesLoading ? (
                  <Skeleton className="h-8 w-12" />
                ) : (
                  <p className="text-3xl font-bold text-foreground">{totalCategories}</p>
                )}
              </div>
              <Tag className="text-secondary opacity-50" size={32} />
            </div>
          </Card>

          {/* Active Banners */}
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Banners Ativos</p>
                {bannersLoading ? (
                  <Skeleton className="h-8 w-12" />
                ) : (
                  <p className="text-3xl font-bold text-foreground">{activeBanners}</p>
                )}
              </div>
              <Image className="text-accent opacity-50" size={32} />
            </div>
          </Card>

          {/* Flash Offers */}
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Ofertas Relâmpago</p>
                {flashOffersLoading ? (
                  <Skeleton className="h-8 w-12" />
                ) : (
                  <p className="text-3xl font-bold text-foreground">{activeFlashOffers}</p>
                )}
              </div>
              <Clock className="text-red-500 opacity-50" size={32} />
            </div>
          </Card>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Clicks Chart */}
          <Card className="p-6">
            <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
              <TrendingUp size={20} />
              Cliques por Dia
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="cliques" fill="#FFE600" />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          {/* Recent Activity */}
          <Card className="p-6">
            <h3 className="font-semibold text-lg mb-4">Atividade Recente</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-4 border-b border-gray-200 dark:border-slate-700">
                <div>
                  <p className="font-medium text-sm">Novo produto adicionado</p>
                  <p className="text-xs text-muted-foreground">Há 2 horas</p>
                </div>
                <Package size={20} className="text-primary" />
              </div>
              <div className="flex items-center justify-between pb-4 border-b border-gray-200 dark:border-slate-700">
                <div>
                  <p className="font-medium text-sm">Banner atualizado</p>
                  <p className="text-xs text-muted-foreground">Há 4 horas</p>
                </div>
                <Image size={20} className="text-secondary" />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-sm">Oferta relâmpago criada</p>
                  <p className="text-xs text-muted-foreground">Há 1 dia</p>
                </div>
                <Clock size={20} className="text-red-500" />
              </div>
            </div>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
