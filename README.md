# Chile Tour — Pacotes turísticos

Aplicação web moderna e responsiva para venda de pacotes turísticos ao Chile, inspirada em Booking.com e Airbnb. Next.js (App Router), TypeScript, Tailwind, Shadcn/UI, React Query, React Hook Form + Zod, Framer Motion.

## Stack

- **Frontend:** Next.js 16 (App Router) + TypeScript
- **Estilo:** Tailwind CSS v4 + Shadcn/UI
- **Estado:** TanStack Query (React Query) + Zustand
- **Auth:** JWT (persistência em localStorage + cookie para middleware)
- **Formulários:** React Hook Form + Zod
- **Datas:** date-fns
- **Animações:** Framer Motion
- **Pagamentos:** Integração preparada para Stripe / Mercado Pago (mockável)

## Como rodar

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

### Modo mock (sem backend)

Por padrão, se `NEXT_PUBLIC_API_URL` não estiver definido, a app usa **dados mock**: login/cadastro, pacotes, disponibilidade, reserva temporária e checkout. Não é necessário backend.

Para forçar mock mesmo com API configurada:

```bash
# .env.local
NEXT_PUBLIC_USE_MOCK=true
```

### Com backend próprio

Crie `.env.local`:

```bash
cp env.example .env.local
```

Edite e defina:

```bash
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

Certifique-se de que o backend implemente os endpoints esperados (ver seção **API**).

## Estrutura

```
src/
├── app/              # Rotas (App Router)
├── components/       # UI reutilizável + layout
├── services/         # Cliente API (auth, packages, reservations, checkout, user)
├── hooks/            # useAuth, usePackages, useReservationTimer, etc.
├── stores/           # Zustand (auth, reservation hold)
├── types/            # Tipos TypeScript
├── utils/            # format (preço, data, duração)
└── lib/              # config, utils (cn), auth-cookies
```

## Funcionalidades

- **Autenticação:** login, cadastro, recuperação de senha, JWT, middleware de rotas privadas
- **Home:** listagem de pacotes, filtros (cidade, preço, data, duração, busca), cards
- **Detalhe do pacote:** galeria, descrição, itinerário, inclusos/exclusos, avaliações, calendário de datas disponíveis, pessoas, total dinâmico, “Garantir vaga” e “Reservar agora”
- **Timer de reserva:** 10 minutos após garantir vaga; persistência em localStorage; cancelamento automático ao expirar
- **Checkout:** resumo, dados do comprador, formas de pagamento (mock / Stripe / Mercado Pago), sucesso/falha
- **Minha conta:** próximas viagens, histórico, detalhe da reserva, status, download de voucher

## API (backend)

Exemplo de contratos:

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| POST | `/auth/login` | Login |
| POST | `/auth/register` | Cadastro |
| GET | `/auth/me` | Usuário autenticado |
| POST | `/auth/forgot-password` | Recuperar senha |
| GET | `/packages` | Listar pacotes (query: city, minPrice, maxPrice, ...) |
| GET | `/packages/:id` | Detalhe do pacote |
| GET | `/packages/:id/availability` | Datas disponíveis (query: from, to) |
| POST | `/reservations/hold` | Criar reserva temporária |
| DELETE | `/reservations/cancel?holdId=...` | Cancelar hold |
| POST | `/checkout/pay` | Processar pagamento |
| GET | `/user/orders` | Pedidos do usuário |

## Scripts

- `npm run dev` — desenvolvimento
- `npm run build` — build de produção
- `npm run start` — rodar build
- `npm run lint` — ESLint

## Licença

MIT.
