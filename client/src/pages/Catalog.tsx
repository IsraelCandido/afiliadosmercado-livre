import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Filter, X } from "lucide-react";

export default function Catalog() {
  const [, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<number | undefined>();
  const [sortBy, setSortBy] = useState("newest");
  const [showFilters, setShowFilters] = useState(false);

  // Get URL params
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const search = params.get("search");
    if (search) {
      setSearchQuery(search);
    }
  }, []);

  // Fetch data
  const { data: products, isLoading: productsLoading } = trpc.products.list.useQuery({
    categoryId: selectedCategory,
    search: searchQuery || undefined,
  });
  const { data: categories, isLoading: categoriesLoading } = trpc.categories.list.useQuery();

  // Sort products
  const sortedProducts = products
    ? [...products].sort((a, b) => {
        const priceA = parseFloat(a.promotionalPrice as any);
        const priceB = parseFloat(b.promotionalPrice as any);
        
        switch (sortBy) {
          case "price-asc":
            return priceA - priceB;
          case "price-desc":
            return priceB - priceA;
          case "discount":
            const discountA = (parseFloat(a.originalPrice as any) - priceA) / parseFloat(a.originalPrice as any);
            const discountB = (parseFloat(b.originalPrice as any) - priceB) / parseFloat(b.originalPrice as any);
            return discountB - discountA;
          default:
            return 0;
        }
      })
    : [];

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCategory(undefined);
    setSortBy("newest");
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header onSearch={handleSearch} />

      <main className="flex-1">
        <div className="container py-8">
          <h1 className="text-4xl font-bold text-foreground mb-8">Catálogo de Ofertas</h1>

          <div className="flex gap-6">
            {/* Sidebar Filters */}
            <aside className={`${showFilters ? "block" : "hidden"} md:block md:w-64 flex-shrink-0`}>
              <div className="bg-white dark:bg-slate-900 rounded-lg p-6 border border-gray-200 dark:border-slate-700">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-bold text-lg">Filtros</h3>
                  <button
                    onClick={() => setShowFilters(false)}
                    className="md:hidden"
                  >
                    <X size={20} />
                  </button>
                </div>

                {/* Search Filter */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold mb-2">Buscar</label>
                  <Input
                    type="text"
                    placeholder="Nome do produto..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>

                {/* Category Filter */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold mb-2">Categoria</label>
                  <div className="space-y-2">
                    <button
                      onClick={() => setSelectedCategory(undefined)}
                      className={`w-full text-left px-3 py-2 rounded transition-colors ${
                        selectedCategory === undefined
                          ? "bg-primary text-primary-foreground"
                          : "hover:bg-gray-100 dark:hover:bg-slate-800"
                      }`}
                    >
                      Todas
                    </button>
                    {categoriesLoading ? (
                      Array.from({ length: 3 }).map((_, i) => (
                        <Skeleton key={i} className="h-8 rounded" />
                      ))
                    ) : categories ? (
                      categories.map((category) => (
                        <button
                          key={category.id}
                          onClick={() => setSelectedCategory(category.id)}
                          className={`w-full text-left px-3 py-2 rounded transition-colors ${
                            selectedCategory === category.id
                              ? "bg-primary text-primary-foreground"
                              : "hover:bg-gray-100 dark:hover:bg-slate-800"
                          }`}
                        >
                          {category.name}
                        </button>
                      ))
                    ) : null}
                  </div>
                </div>

                {/* Sort Filter */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold mb-2">Ordenar por</label>
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <option value="newest">Mais Recentes</option>
                    <option value="price-asc">Menor Preço</option>
                    <option value="price-desc">Maior Preço</option>
                    <option value="discount">Maior Desconto</option>
                  </Select>
                </div>

                {/* Clear Filters */}
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={clearFilters}
                >
                  Limpar Filtros
                </Button>
              </div>
            </aside>

            {/* Products Grid */}
            <div className="flex-1">
              {/* Mobile Filter Button */}
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="md:hidden mb-6 flex items-center gap-2 px-4 py-2 border border-gray-200 dark:border-slate-700 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-900"
              >
                <Filter size={18} />
                Filtros
              </button>

              {/* Results Count */}
              <p className="text-sm text-muted-foreground mb-6">
                {productsLoading ? "Carregando..." : `${sortedProducts.length} produtos encontrados`}
              </p>

              {/* Products Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {productsLoading ? (
                  Array.from({ length: 12 }).map((_, i) => (
                    <Skeleton key={i} className="h-80 rounded-lg" />
                  ))
                ) : sortedProducts.length > 0 ? (
                  sortedProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))
                ) : (
                  <div className="col-span-full text-center py-12">
                    <p className="text-muted-foreground mb-4">
                      Nenhum produto encontrado com os filtros selecionados
                    </p>
                    <Button variant="outline" onClick={clearFilters}>
                      Limpar Filtros
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
