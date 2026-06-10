import { useRoute } from "wouter";
import { trpc } from "@/lib/trpc";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function Category() {
  const [, params] = useRoute("/categoria/:slug");
  const slug = params?.slug;

  // Fetch categories to find the one with matching slug
  const { data: categories, isLoading: categoriesLoading } = trpc.categories.list.useQuery();
  const category = categories?.find((c) => c.slug === slug);

  // Fetch products for this category
  const { data: products, isLoading: productsLoading } = trpc.products.list.useQuery(
    { categoryId: category?.id },
    { enabled: !!category }
  );

  if (categoriesLoading) {
    return (
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-1 container py-8">
          <Skeleton className="h-10 w-1/3 rounded mb-8" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <Skeleton key={i} className="h-80 rounded-lg" />
            ))}
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!category) {
    return (
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-1 container py-8 text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Categoria não encontrada</h1>
          <p className="text-muted-foreground mb-6">
            A categoria que você está procurando não existe.
          </p>
          <Link href="/catalogo">
            <Button>Voltar ao Catálogo</Button>
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1">
        <div className="container py-8">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center gap-4 mb-4">
              <span className="text-4xl">{category.icon || "📦"}</span>
              <div>
                <h1 className="text-4xl font-bold text-foreground">
                  {category.name}
                </h1>
                {category.description && (
                  <p className="text-muted-foreground mt-2">
                    {category.description}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div>
            {productsLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {Array.from({ length: 8 }).map((_, i) => (
                  <Skeleton key={i} className="h-80 rounded-lg" />
                ))}
              </div>
            ) : products && products.length > 0 ? (
              <>
                <p className="text-sm text-muted-foreground mb-6">
                  {products.length} produtos encontrados
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </>
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-foreground mb-6">
                  Nenhum produto encontrado nesta categoria
                </p>
                <Link href="/catalogo">
                  <Button variant="outline">
                    Ver Outros Produtos
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
