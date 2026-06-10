import { useAuth } from "@/_core/hooks/useAuth";
import { useLocation } from "wouter";
import { useEffect, useState } from "react";
import { trpc } from "@/lib/trpc";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Copy, Check, Share2 } from "lucide-react";
import { toast } from "sonner";

export default function AffiliateArea() {
  const { user, isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();
  const [copied, setCopied] = useState(false);

  // Redirect if not authenticated
  useEffect(() => {
    if (!isAuthenticated) {
      setLocation("/");
    }
  }, [isAuthenticated, setLocation]);

  // Fetch affiliate data
  const { data: affiliate, isLoading } = trpc.affiliates.getMe.useQuery();
  const createAffiliateMutation = trpc.affiliates.createMe.useMutation();

  // Create affiliate if doesn't exist
  useEffect(() => {
    if (!affiliate && !isLoading && isAuthenticated) {
      createAffiliateMutation.mutate();
    }
  }, [affiliate, isLoading, isAuthenticated]);

  const handleCopyLink = () => {
    if (affiliate) {
      const link = `${window.location.origin}?ref=${affiliate.affiliateCode}`;
      navigator.clipboard.writeText(link);
      setCopied(true);
      toast.success("Link copiado!");
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleShare = (platform: string) => {
    if (affiliate) {
      const link = `${window.location.origin}?ref=${affiliate.affiliateCode}`;
      const text = "Confira as melhores ofertas na OfertaClick!";

      const urls: Record<string, string> = {
        whatsapp: `https://wa.me/?text=${encodeURIComponent(text + " " + link)}`,
        facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(link)}`,
        twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(link)}`,
      };

      if (urls[platform]) {
        window.open(urls[platform], "_blank");
      }
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1">
        <div className="container py-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Minha Área de Afiliado</h1>
          <p className="text-muted-foreground mb-8">
            Ganhe comissões compartilhando as melhores ofertas
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {/* Affiliate Code */}
            <Card className="p-6">
              <p className="text-sm text-muted-foreground mb-2">Seu Código de Afiliado</p>
              {isLoading || !affiliate ? (
                <Skeleton className="h-8 w-32" />
              ) : (
                <p className="text-2xl font-bold text-primary">{affiliate.affiliateCode}</p>
              )}
            </Card>

            {/* Total Clicks */}
            <Card className="p-6">
              <p className="text-sm text-muted-foreground mb-2">Total de Cliques</p>
              {isLoading || !affiliate ? (
                <Skeleton className="h-8 w-16" />
              ) : (
                <p className="text-2xl font-bold text-foreground">{affiliate.totalClicks}</p>
              )}
            </Card>

            {/* Commission */}
            <Card className="p-6">
              <p className="text-sm text-muted-foreground mb-2">Comissão Total</p>
              {isLoading || !affiliate ? (
                <Skeleton className="h-8 w-24" />
              ) : (
                <p className="text-2xl font-bold text-secondary">
                  R$ {parseFloat(affiliate.totalCommission as any).toFixed(2)}
                </p>
              )}
            </Card>
          </div>

          {/* Affiliate Link */}
          <Card className="p-6 mb-8">
            <h2 className="text-2xl font-bold text-foreground mb-4">Seu Link de Afiliado</h2>
            {isLoading || !affiliate ? (
              <Skeleton className="h-12 w-full" />
            ) : (
              <div className="flex gap-2">
                <Input
                  type="text"
                  readOnly
                  value={`${window.location.origin}?ref=${affiliate.affiliateCode}`}
                  className="flex-1"
                />
                <Button
                  onClick={handleCopyLink}
                  className="gap-2"
                >
                  {copied ? (
                    <Check size={20} />
                  ) : (
                    <Copy size={20} />
                  )}
                </Button>
              </div>
            )}
          </Card>

          {/* Share Options */}
          <Card className="p-6">
            <h2 className="text-2xl font-bold text-foreground mb-4">Compartilhar</h2>
            <div className="flex gap-2 flex-wrap">
              <Button
                variant="outline"
                onClick={() => handleShare("whatsapp")}
              >
                WhatsApp
              </Button>
              <Button
                variant="outline"
                onClick={() => handleShare("facebook")}
              >
                Facebook
              </Button>
              <Button
                variant="outline"
                onClick={() => handleShare("twitter")}
              >
                Twitter
              </Button>
            </div>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
}
