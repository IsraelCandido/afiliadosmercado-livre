import { trpc } from "@/lib/trpc";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BannerCarousel from "@/components/BannerCarousel";
import ProductCard from "@/components/ProductCard";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Flame, Star, TrendingUp, Zap, Heart, Clock } from "lucide-react";
import { useState } from "react";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");

  // Fetch data
  const { data: banners, isLoading: bannersLoading } = trpc.banners.list.useQuery("hero");
  const { data: products, isLoading: productsLoading } = trpc.products.list.useQuery({
    featured: true,
  });
  const { data: categories, isLoading: categoriesLoading } = trpc.categories.list.useQuery();
  const { data: flashOffers, isLoading: flashOffersLoading } = trpc.flashOffers.getActive.useQuery();

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    // Redirect to catalog with search query
    window.location.href = `/catalogo?search=${encodeURIComponent(query)}`;
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header onSearch={handleSearch} />

      <main className="flex-1">
        {/* Banner Carousel */}
        <section className="container py-8">
          {bannersLoading ? (
            <Skeleton className="w-full h-96 rounded-lg" />
          ) : banners && banners.length > 0 ? (
            <BannerCarousel banners={banners} />
          ) : null}
        </section>

        {/* Flash Offers Section */}
        {flashOffers && flashOffers.length > 0 && (
          <section className="bg-red-50 dark:bg-red-950/20 py-12">
            <div className="container">
              <div className="flex items-center gap-2 mb-6">
                <Zap className="text-red-500" size={28} />
                <h2 className="text-3xl font-bold text-foreground">Ofertas Relâmpago</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {flashOffers.slice(0, 4).map((offer) => (
                  <div key={offer.id} className="bg-white dark:bg-slate-900 rounded-lg p-4 border-2 border-red-200 dark:border-red-900">
                    <div className="text-red-500 font-bold mb-2">⚡ {offer.promotionalText}</div>
                    <p className="text-sm text-muted-foreground mb-3">
                      Produto ID: {offer.productId}
                    </p>
                    <div className="text-2xl font-bold text-primary mb-4">
                      R$ {parseFloat(offer.promotionalPrice as any).toFixed(2)}
                    </div>
                    <Link href={`/produto/${offer.productId}`}>
                      <Button className="w-full" size="sm">
                        Ver Oferta
                      </Button>
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Featured Products Section */}
        <section className="container py-12">
          <div className="flex items-center gap-2 mb-6">
            <Star className="text-secondary" size={28} />
            <h2 className="text-3xl font-bold text-foreground">Produtos em Destaque</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {productsLoading ? (
              Array.from({ length: 4 }).map((_, i) => (
                <Skeleton key={i} className="h-80 rounded-lg" />
              ))
            ) : products && products.length > 0 ? (
              products.slice(0, 4).map((product) => (
                <ProductCard key={product.id} product={product} featured />
              ))
            ) : (
              <p className="col-span-full text-center text-muted-foreground">
                Nenhum produto em destaque no momento
              </p>
            )}
          </div>
          <div className="text-center mt-8">
            <Link href="/catalogo">
              <Button size="lg" variant="outline">
                Ver Todos os Produtos
              </Button>
            </Link>
          </div>
        </section>

        {/* Categories Section */}
        <section className="bg-gray-50 dark:bg-slate-900 py-12">
          <div className="container">
            <h2 className="text-3xl font-bold text-foreground mb-8">Categorias Populares</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {categoriesLoading ? (
                Array.from({ length: 6 }).map((_, i) => (
                  <Skeleton key={i} className="h-24 rounded-lg" />
                ))
              ) : categories && categories.length > 0 ? (
                categories.slice(0, 6).map((category) => (
                  <Link key={category.id} href={`/categoria/${category.slug}`}>
                    <a className="bg-white dark:bg-slate-800 rounded-lg p-4 text-center hover:shadow-md transition-shadow">
                      <div className="text-3xl mb-2">{category.icon || "📦"}</div>
                      <p className="font-semibold text-sm text-foreground line-clamp-2">
                        {category.name}
                      </p>
                    </a>
                  </Link>
                ))
              ) : null}
            </div>
          </div>
        </section>

        {/* Info Sections */}
        <section className="container py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white dark:bg-slate-900 rounded-lg p-6 border border-gray-200 dark:border-slate-700 text-center">
              <Flame className="text-primary mx-auto mb-4" size={32} />
              <h3 className="font-bold text-lg mb-2">Ofertas Exclusivas</h3>
              <p className="text-sm text-muted-foreground">
                Encontre as melhores ofertas de produtos afiliados em um só lugar
              </p>
            </div>
            <div className="bg-white dark:bg-slate-900 rounded-lg p-6 border border-gray-200 dark:border-slate-700 text-center">
              <TrendingUp className="text-secondary mx-auto mb-4" size={32} />
              <h3 className="font-bold text-lg mb-2">Rastreamento de Cliques</h3>
              <p className="text-sm text-muted-foreground">
                Monitore seus cliques e ganhe comissões com nosso sistema de afiliados
              </p>
            </div>
            <div className="bg-white dark:bg-slate-900 rounded-lg p-6 border border-gray-200 dark:border-slate-700 text-center">
              <Heart className="text-red-500 mx-auto mb-4" size={32} />
              <h3 className="font-bold text-lg mb-2">Favoritos Personalizados</h3>
              <p className="text-sm text-muted-foreground">
                Salve seus produtos favoritos e receba notificações de novas ofertas
              </p>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-gradient-to-r from-primary to-secondary py-12">
          <div className="container text-center text-white">
            <h2 className="text-3xl font-bold mb-4">Torne-se um Afiliado</h2>
            <p className="text-lg mb-6 opacity-90">
              Ganhe comissões compartilhando as melhores ofertas com seus amigos
            </p>
            <Link href="/affiliate">
              <Button size="lg" variant="outline" className="bg-white text-primary hover:bg-gray-100">
                Começar Agora
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
