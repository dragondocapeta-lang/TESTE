/*
# Criação do schema para "Fora do Radar"

1. New Tables
- `continentes` - continentes do mundo
- `paises` - países com bandeiras e referência a continentes
- `ligas` - ligas de futebol com referência a países
- `clubes` - clubes com detalhes completos e referência a ligas
- `perfis` - perfis de utilizadores com referência a auth.users

2. Security
- Enable RLS em todas as tabelas
- Clubes, paises, ligas, continentes são publicos
- Perfis são protegidos por autenticação
*/

CREATE TABLE IF NOT EXISTS continentes (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    nome text NOT NULL UNIQUE,
    criado_em timestamptz DEFAULT now()
);

ALTER TABLE continentes ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_continentes" ON continentes;
CREATE POLICY "select_continentes" ON continentes FOR SELECT
    TO anon, authenticated USING (true);

CREATE TABLE IF NOT EXISTS paises (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    nome text NOT NULL,
    bandeira text NOT NULL,
    continente_id uuid NOT NULL REFERENCES continentes(id) ON DELETE CASCADE,
    criado_em timestamptz DEFAULT now()
);

ALTER TABLE paises ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_paises" ON paises;
CREATE POLICY "select_paises" ON paises FOR SELECT
    TO anon, authenticated USING (true);

CREATE INDEX IF NOT EXISTS idx_paises_continente ON paises(continente_id);

CREATE TABLE IF NOT EXISTS ligas (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    nome text NOT NULL,
    pais_id uuid NOT NULL REFERENCES paises(id) ON DELETE CASCADE,
    criado_em timestamptz DEFAULT now()
);

ALTER TABLE ligas ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_ligas" ON ligas;
CREATE POLICY "select_ligas" ON ligas FOR SELECT
    TO anon, authenticated USING (true);

CREATE INDEX IF NOT EXISTS idx_ligas_pais ON ligas(pais_id);

CREATE TABLE IF NOT EXISTS clubes (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    nome text NOT NULL,
    escudo text NOT NULL,
    fundacao integer NOT NULL,
    estadio text NOT NULL,
    foto_estadio text NOT NULL,
    cidade text NOT NULL,
    descricao text NOT NULL,
    titulos text NOT NULL,
    camisola_principal text NOT NULL,
    camisola_alternativa text NOT NULL,
    liga_id uuid NOT NULL REFERENCES ligas(id) ON DELETE CASCADE,
    criado_em timestamptz DEFAULT now()
);

ALTER TABLE clubes ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_clubes" ON clubes;
CREATE POLICY "select_clubes" ON clubes FOR SELECT
    TO anon, authenticated USING (true);

CREATE INDEX IF NOT EXISTS idx_clubes_liga ON clubes(liga_id);

CREATE TABLE IF NOT EXISTS perfis (
    id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    nome text NOT NULL,
    email text NOT NULL,
    criado_em timestamptz DEFAULT now()
);

ALTER TABLE perfis ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_perfil" ON perfis;
CREATE POLICY "select_own_perfil" ON perfis FOR SELECT
    TO authenticated USING (auth.uid() = id);

DROP POLICY IF EXISTS "insert_own_perfil" ON perfis;
CREATE POLICY "insert_own_perfil" ON perfis FOR INSERT
    TO authenticated WITH CHECK (auth.uid() = id);

DROP POLICY IF EXISTS "update_own_perfil" ON perfis;
CREATE POLICY "update_own_perfil" ON perfis FOR UPDATE
    TO authenticated USING (auth.uid() = id) WITH CHECK (auth.uid() = id);

DROP POLICY IF EXISTS "delete_own_perfil" ON perfis;
CREATE POLICY "delete_own_perfil" ON perfis FOR DELETE
    TO authenticated USING (auth.uid() = id);
