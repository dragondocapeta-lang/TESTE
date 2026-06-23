# Fora do Radar

Website moderno dedicado a apresentar clubes de futebol menos conhecidos e com pouca visibilidade internacional.

## Tecnologias

- **React + TypeScript** - Frontend SPA
- **Tailwind CSS** - Estilos responsivos
- **Lucide React** - Icones
- **React Router** - Navegação
- **Supabase** - Backend e Base de Dados
- **Vite** - Build tool

## Design

Tema inovador com fundo escuro e cores vivas:
- Preto profundo (#0a0a0f)
- Cyan neon (#00d4ff)
- Magenta vibrante (#ff2d6a)
- Verde relva (#00e676)
- Amarelo âmbar (#ffc107)
- Roxo elétrico (#8b5cf6)

## Estrutura do Site

1. **Home** - Hero com clube aleatorio + lista de países
2. **Países** - Grid de países por continente
3. **Ligas** - Ligas de cada país
4. **Clubes** - Clubes de cada liga com pesquisa
5. **Clube** - Detalhes completos do clube
6. **Login** - Autenticação com Supabase
7. **Perfil** - Perfil do utilizador

## Base de Dados

### Tabelas
- `continentes` - 6 continentes
- `paises` - 48 países do Mundial 2026
- `ligas` - 2 ligas por país
- `clubes` - Clubes com detalhes completos
- `perfis` - Perfis de utilizadores

### Seed
- 6 continentes
- 48 países (grupos A-L do Mundial 2026)
- 96 ligas (2 por país)
- 48 clubes

## Scripts

```bash
npm run dev      # Desenvolvimento
npm run build    # Build de produção
npm run preview  # Preview do build
```

## Variáveis de Ambiente

As variáveis do Supabase já estão pre-configuradas no projeto.

## Licença

MIT
