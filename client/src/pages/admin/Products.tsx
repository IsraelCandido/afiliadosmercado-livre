import { useAuth } from "@/_core/hooks/useAuth";
import { useLocation } from "wouter";
import { useEffect } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function AdminProducts() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (user && user.role !== "admin") {
      setLocation("/");
    }
  }, [user, setLocation]);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-foreground">Gerenciar Produtos</h1>
          <Button>Adicionar Produto</Button>
        </div>

        <Card className="p-6">
          <p className="text-muted-foreground">Página de gerenciamento de produtos em desenvolvimento...</p>
        </Card>
      </div>
    </DashboardLayout>
  );
}
