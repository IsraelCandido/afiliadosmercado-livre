import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getLoginUrl } from "@/const";
import { Search, ShoppingCart } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";

interface HeaderProps {
  onSearch?: (query: string) => void;
}

export default function Header({ onSearch }: HeaderProps) {
  const { user, isAuthenticated } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearch) {
      onSearch(searchQuery);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white dark:bg-slate-900 border-b border-gray-200 dark:border-slate-700 shadow-sm">
      <div className="container py-4">
        <div className="flex items-center justify-between gap-4 mb-4">
          {/* Logo */}
          <Link href="/">
            <a className="flex items-center gap-2 font-bold text-2xl text-primary hover:opacity-80 transition-opacity">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center text-white">
                <ShoppingCart size={24} />
              </div>
              <span>OfertaClick</span>
            </a>
          </Link>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="flex-1 max-w-md">
            <div className="relative">
              <Input
                type="text"
                placeholder="Buscar ofertas..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4"
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
            </div>
          </form>

          {/* Auth Buttons */}
          <div className="flex items-center gap-2">
            {isAuthenticated ? (
              <>
                <span className="text-sm text-muted-foreground">
                  {user?.name || "Usuário"}
                </span>
                {user?.role === "admin" && (
                  <Link href="/admin">
                    <Button variant="outline" size="sm">
                      Painel Admin
                    </Button>
                  </Link>
                )}
                {user?.role === "user" && (
                  <Link href="/affiliate">
                    <Button variant="outline" size="sm">
                      Minha Área
                    </Button>
                  </Link>
                )}
              </>
            ) : (
              <a href={getLoginUrl()}>
                <Button size="sm">
                  Entrar
                </Button>
              </a>
            )}
          </div>
        </div>

        {/* Categories Navigation */}
        <nav className="flex gap-4 overflow-x-auto pb-2 -mb-2">
          <Link href="/catalogo">
            <a className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors whitespace-nowrap">
              Todos os Produtos
            </a>
          </Link>
          <a href="#" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors whitespace-nowrap">
            Eletrônicos
          </a>
          <a href="#" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors whitespace-nowrap">
            Informática
          </a>
          <a href="#" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors whitespace-nowrap">
            Casa
          </a>
          <a href="#" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors whitespace-nowrap">
            Moda
          </a>
          <a href="#" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors whitespace-nowrap">
            Promoções
          </a>
        </nav>
      </div>
    </header>
  );
}
