import { useState } from "react";
import { useRoute } from "wouter";
import { trpc } from "@/lib/trpc";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CountdownTimer from "@/components/CountdownTimer";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Heart, Share2, Copy, Check } from "lucide-react";
import { toast } from "sonner";

export default function ProductDetail() {
  const [, params] = useRoute("/produto/:id");
  const [isFavorited, setIsFavorited] = useState(false);
  const [copied, setCopied] = useState(false);

  const productId = params?.id ? parseInt(params.id) : undefined;

  // Fetch product
  const { data: product, isLoading } = trpc.products.getById.useQuery(productId || 0, {
    enabled: !!productId,
  });

  // Fetch flash offer if exists
  const { data: flashOffers } = trpc.flashOffers.getActive.useQuery();
  const flashOffer = flashOffers?.find((f) => f.productId === productId);

  // Record click
  const recordClickMutation = trpc.clicks.record.useMutation({
    onSuccess: () => {
      // Click recorded successfully
    },
  });

  const handleBuyClick = async () => {
    if (product) {
      try {
        await recordClickMutation.mutateAsync({
          productId: product.id,
        });
        // Redirect only after click is recorded successfully
        window.open(product.affiliateLink, "_blank");
      } catch (error) {
        console.error("Erro ao registrar clique:", error);
        toast.error("Erro ao registrar clique. Redirecionando...");
        // Still redirect even if click recording fails
        window.open(product.affiliateLink, "_blank");
      }
    }
  };

  const handleCopyLink = () => {
    if (product) {
      const link = `${window.location.origin}/produto/${product.id}`;
      navigator.clipboard.writeText(link);
      setCopied(true);
      toast.success("Link copiado!");
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleShare = (platform: string) => {
    if (product) {
      const link = `${window.location.origin}/produto/${product.id}`;
      const text = `Confira esta oferta: ${product.title}`;

      const urls: Record<string, string> = {
        whatsapp: `https://wa.me/?text=${encodeURIComponent(text + " " + link)}`,
        facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(link)}`,
        twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(link)}`,
        telegram: `https://t.me/share/url?url=${encodeURIComponent(link)}&text=${encodeURIComponent(text)}`,
      };

      if (urls[platform]) {
        window.open(urls[platform], "_blank");
      }
    }
  };

  if (isLoading) {
    return (
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-1 container py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Skeleton className="h-96 rounded-lg" />
            <div className="space-y-4">
              <Skeleton className="h-8 w-3/4 rounded" />
              <Skeleton className="h-6 w-1/2 rounded" />
              <Skeleton className="h-12 rounded" />
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-1 container py-8 text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Produto não encontrado</h1>
          <p className="text-muted-foreground">O produto que você está procurando não existe.</p>
        </main>
        <Footer />
      </div>
    );
  }

  const originalPrice = parseFloat(product.originalPrice as any);
  const promotionalPrice = parseFloat(product.promotionalPrice as any);
  const discount = Math.round(((originalPrice - promotionalPrice) / originalPrice) * 100);
  const savings = originalPrice - promotionalPrice;

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1">
        <div className="container py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            {/* Product Image */}
            <div className="bg-gray-100 dark:bg-slate-800 rounded-lg overflow-hidden aspect-square flex items-center justify-center">
              {product.imageUrl ? (
                <img
                  src={product.imageUrl}
                  alt={product.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="text-muted-foreground">Sem imagem</div>
              )}
            </div>

            {/* Product Info */}
            <div className="flex flex-col">
              <h1 className="text-4xl font-bold text-foreground mb-2">
                {product.title}
              </h1>

              {product.subtitle && (
                <p className="text-lg text-muted-foreground mb-4">
                  {product.subtitle}
                </p>
              )}

              {/* Rating */}
              {product.rating && (
                <div className="flex items-center gap-2 mb-6">
                  <div className="flex text-yellow-400">
                    {"★".repeat(Math.floor(parseFloat(product.rating as any)))}
                    {"☆".repeat(5 - Math.floor(parseFloat(product.rating as any)))}
                  </div>
                  <span className="text-sm text-muted-foreground">
                    ({product.rating})
                  </span>
                </div>
              )}

              {/* Flash Offer Timer */}
              {flashOffer && (
                <div className="mb-6 p-4 bg-red-50 dark:bg-red-950/20 rounded-lg">
                  <p className="text-sm font-semibold text-red-600 dark:text-red-400 mb-3">
                    ⚡ {flashOffer.promotionalText}
                  </p>
                  <CountdownTimer endDate={flashOffer.endDate} />
                </div>
              )}

              {/* Prices */}
              <div className="mb-6 p-6 bg-gray-50 dark:bg-slate-900 rounded-lg border-2 border-primary">
                <div className="flex items-baseline gap-3 mb-2">
                  <span className="text-4xl font-bold text-primary">
                    R$ {promotionalPrice.toFixed(2)}
                  </span>
                  {originalPrice > promotionalPrice && (
                    <span className="text-lg text-muted-foreground line-through">
                      R$ {originalPrice.toFixed(2)}
                    </span>
                  )}
                </div>
                <div className="flex gap-4 text-sm">
                  {discount > 0 && (
                    <div className="bg-primary text-primary-foreground px-3 py-1 rounded font-semibold">
                      -{discount}%
                    </div>
                  )}
                  {savings > 0 && (
                    <div className="text-green-600 dark:text-green-400 font-semibold">
                      Economia: R$ {savings.toFixed(2)}
                    </div>
                  )}
                </div>
              </div>

              {/* Description */}
              {product.description && (
                <div className="mb-6">
                  <h3 className="font-semibold text-lg mb-2">Descrição</h3>
                  <p className="text-muted-foreground">
                    {product.description}
                  </p>
                </div>
              )}

              {/* Action Buttons */}
              <div className="space-y-3 mb-6">
                <Button
                  size="lg"
                  className="w-full"
                  onClick={handleBuyClick}
                  disabled={recordClickMutation.isPending}
                >
                  {recordClickMutation.isPending ? "Registrando clique..." : "Comprar Agora"}
                </Button>

                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="lg"
                    className="flex-1 gap-2"
                    onClick={() => setIsFavorited(!isFavorited)}
                  >
                    <Heart
                      size={20}
                      className={isFavorited ? "fill-red-500 text-red-500" : ""}
                    />
                    {isFavorited ? "Favoritado" : "Favoritar"}
                  </Button>

                  <Button
                    variant="outline"
                    size="lg"
                    className="gap-2"
                    onClick={handleCopyLink}
                  >
                    {copied ? (
                      <Check size={20} />
                    ) : (
                      <Copy size={20} />
                    )}
                  </Button>
                </div>
              </div>

              {/* Share Buttons */}
              <div>
                <p className="text-sm font-semibold mb-3">Compartilhar:</p>
                <div className="grid grid-cols-4 gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleShare("whatsapp")}
                  >
                    WhatsApp
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleShare("facebook")}
                  >
                    Facebook
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleShare("twitter")}
                  >
                    Twitter
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleShare("telegram")}
                  >
                    Telegram
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Full Description */}
          {product.fullDescription && (
            <div className="bg-white dark:bg-slate-900 rounded-lg p-8 border border-gray-200 dark:border-slate-700">
              <h2 className="text-2xl font-bold text-foreground mb-4">Detalhes Completos</h2>
              <div className="prose dark:prose-invert max-w-none">
                {product.fullDescription}
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
