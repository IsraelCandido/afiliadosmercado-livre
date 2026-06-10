# OfertaClick - Guia de Configuração

## 🚀 Início Rápido

### Pré-requisitos
- Node.js 18+
- pnpm 10+
- MySQL 8+ (ou TiDB, PlanetScale)

### Instalação Local

```bash
# 1. Clonar repositório
git clone <seu-repo>
cd ofertaclick

# 2. Instalar dependências
pnpm install

# 3. Configurar banco de dados
# Edite o arquivo .env com suas credenciais
DATABASE_URL=mysql://user:password@localhost:3306/ofertaclick

# 4. Aplicar migrations
pnpm drizzle-kit generate
pnpm drizzle-kit migrate

# 5. Executar em desenvolvimento
pnpm dev
```

Acesse `http://localhost:3000`

## 📦 Estrutura do Projeto

```
ofertaclick/
├── client/                 # Frontend React
│   ├── src/
│   │   ├── pages/         # Páginas da aplicação
│   │   ├── components/    # Componentes reutilizáveis
│   │   ├── hooks/         # Custom hooks
│   │   └── lib/           # Utilidades
│   └── public/            # Arquivos estáticos
├── server/                # Backend Express + tRPC
│   ├── routers.ts         # Procedures tRPC
│   ├── db.ts              # Queries de banco de dados
│   └── _core/             # Framework interno
├── drizzle/               # Schema e migrations
├── shared/                # Tipos compartilhados
└── scripts/               # Scripts utilitários
```

## 🗄️ Banco de Dados

### Tabelas Principais

- **users**: Usuários autenticados
- **products**: Produtos/ofertas
- **categories**: Categorias de produtos
- **banners**: Banners promocionais
- **clicks**: Registro de cliques em links
- **affiliates**: Dados de afiliados
- **flashOffers**: Ofertas relâmpago com timer

### Migrations

```bash
# Gerar nova migration
pnpm drizzle-kit generate

# Aplicar migrations
pnpm drizzle-kit migrate

# Visualizar schema
pnpm drizzle-kit studio
```

## 🔐 Autenticação

- **OAuth**: Manus OAuth (automático)
- **Sessão**: JWT em cookie
- **Roles**: admin, user
- **Proteção**: Procedures protegidas no backend

## 🎨 Design

- **Cores**: Amarelo (#FFE600) e Azul (#2D3277) - Mercado Livre
- **Framework CSS**: Tailwind CSS 4
- **Componentes**: shadcn/ui
- **Ícones**: Lucide React

## 📱 Funcionalidades

### Público
- [x] Catálogo de produtos
- [x] Filtros e busca
- [x] Detalhe do produto
- [x] Rastreamento de cliques
- [x] Compartilhamento social
- [x] Contador regressivo

### Admin
- [x] Dashboard com métricas
- [x] CRUD de produtos
- [x] CRUD de categorias
- [x] CRUD de banners
- [x] Relatórios

### Afiliado
- [x] Link personalizado
- [x] Estatísticas de cliques
- [x] Comissões
- [x] Compartilhamento

## 🧪 Testes

```bash
# Executar testes
pnpm test

# Watch mode
pnpm test:watch

# Cobertura
pnpm test:coverage
```

## 🚢 Deploy

### Vercel

1. **Conectar repositório**
   ```bash
   git push origin main
   ```

2. **Configurar variáveis de ambiente**
   - DATABASE_URL
   - JWT_SECRET
   - VITE_APP_ID
   - etc.

3. **Deploy automático**
   - Vercel detecta e faz deploy automaticamente

### Variáveis de Ambiente Necessárias

```
DATABASE_URL
JWT_SECRET
VITE_APP_ID
OAUTH_SERVER_URL
VITE_OAUTH_PORTAL_URL
OWNER_OPEN_ID
OWNER_NAME
BUILT_IN_FORGE_API_URL
BUILT_IN_FORGE_API_KEY
VITE_FRONTEND_FORGE_API_KEY
VITE_FRONTEND_FORGE_API_URL
VITE_ANALYTICS_ENDPOINT
VITE_ANALYTICS_WEBSITE_ID
VITE_APP_TITLE
VITE_APP_LOGO
```

## 🔧 Scripts Úteis

```bash
# Desenvolvimento
pnpm dev              # Inicia servidor de dev

# Build
pnpm build            # Build para produção
pnpm start            # Inicia servidor de produção

# Qualidade
pnpm check            # Type checking
pnpm format           # Formata código
pnpm test             # Executa testes

# Database
pnpm drizzle-kit generate    # Gera migrations
pnpm drizzle-kit migrate     # Aplica migrations
pnpm drizzle-kit studio      # Abre studio visual
```

## 📝 API Endpoints

### Produtos
- `GET /api/trpc/products.list` - Listar produtos
- `GET /api/trpc/products.getById` - Detalhe do produto
- `POST /api/trpc/products.create` - Criar (admin)
- `POST /api/trpc/products.update` - Atualizar (admin)
- `POST /api/trpc/products.delete` - Deletar (admin)

### Categorias
- `GET /api/trpc/categories.list` - Listar categorias
- `POST /api/trpc/categories.create` - Criar (admin)
- `POST /api/trpc/categories.update` - Atualizar (admin)
- `POST /api/trpc/categories.delete` - Deletar (admin)

### Cliques
- `POST /api/trpc/clicks.record` - Registrar clique
- `GET /api/trpc/clicks.getByProduct` - Cliques por produto

### Afiliados
- `GET /api/trpc/affiliates.getMe` - Dados do afiliado
- `POST /api/trpc/affiliates.createMe` - Criar afiliado

## 🐛 Troubleshooting

### Erro de conexão com banco
```bash
# Verifique DATABASE_URL
echo $DATABASE_URL

# Teste conexão
mysql -h localhost -u user -p database_name
```

### Erro de build
```bash
# Limpe cache
rm -rf .next dist node_modules/.vite

# Reinstale dependências
pnpm install
```

### Erro de autenticação
- Verifique VITE_APP_ID
- Verifique OAUTH_SERVER_URL
- Limpe cookies do navegador

## 📚 Documentação

- [Manus Docs](https://docs.manus.im)
- [tRPC Docs](https://trpc.io)
- [Drizzle Docs](https://orm.drizzle.team)
- [Tailwind Docs](https://tailwindcss.com)

## 📞 Suporte

Para dúvidas ou problemas:
1. Consulte a documentação
2. Verifique os logs em `.manus-logs/`
3. Abra uma issue no repositório

## 📄 Licença

MIT
