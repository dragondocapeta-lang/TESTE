/*
# Seed: Ligas
Insere 2 ligas por cada país.
*/

INSERT INTO ligas (nome, pais_id)
SELECT v.nome, p.id
FROM (VALUES
  ('Liga MX', 'México'), ('Liga de Expansão MX', 'México'),
  ('Liga FPD', 'Costa Rica'), ('Segunda Divisão', 'Costa Rica'),
  ('SVB Eerste Divisie', 'Suriname'), ('SVB Eerste Divisie B', 'Suriname'),
  ('LPF', 'Panamá'), ('Segunda Divisão', 'Panamá'),
  ('Série A', 'Brasil'), ('Série B', 'Brasil'),
  ('Super League', 'Suíça'), ('Challenge League', 'Suíça'),
  ('Liga Dominicana', 'República Dominicana'), ('Segunda Divisão', 'República Dominicana'),
  ('Liga DPR', 'Coreia do Norte'), ('Segunda Divisão', 'Coreia do Norte'),
  ('Primera División', 'Argentina'), ('Primera Nacional', 'Argentina'),
  ('Primeira Liga', 'Portugal'), ('Liga Portugal 2', 'Portugal'),
  ('1. CFL', 'Montenegro'), ('2. CFL', 'Montenegro'),
  ('MLS', 'Estados Unidos'), ('USL Championship', 'Estados Unidos'),
  ('Serie A', 'Itália'), ('Serie B', 'Itália'),
  ('Primera División', 'Chile'), ('Segunda División', 'Chile'),
  ('Süper Lig', 'Turquia'), ('1. Lig', 'Turquia'),
  ('Premier League', 'Mongólia'), ('Segunda Divisão', 'Mongólia'),
  ('Bundesliga', 'Alemanha'), ('2. Bundesliga', 'Alemanha'),
  ('Primera División', 'Uruguai'), ('Segunda División', 'Uruguai'),
  ('Super League', 'Zâmbia'), ('Segunda Divisão', 'Zâmbia'),
  ('Super League', 'Malásia'), ('Premier League', 'Malásia'),
  ('Ligue 1', 'França'), ('Ligue 2', 'França'),
  ('Primera División', 'Paraguai'), ('Segunda División', 'Paraguai'),
  ('Erovnuli Liga', 'Geórgia'), ('Erovnuli Liga 2', 'Geórgia'),
  ('CPL', 'Canadá'), ('Segunda Divisão', 'Canadá'),
  ('Premier League', 'Inglaterra'), ('EFL Championship', 'Inglaterra'),
  ('Primera A', 'Colômbia'), ('Primera B', 'Colômbia'),
  ('Ghana Premier League', 'Gana'), ('Division One', 'Gana'),
  ('Syrian Premier League', 'Síria'), ('Segunda Divisão', 'Síria'),
  ('La Liga', 'Espanha'), ('Segunda División', 'Espanha'),
  ('Serie A', 'Equador'), ('Serie B', 'Equador'),
  ('Ligue 1', 'Argélia'), ('Ligue 2', 'Argélia'),
  ('NZ National League', 'Nova Zelândia'), ('Segunda Divisão', 'Nova Zelândia'),
  ('Jupiler Pro League', 'Bélgica'), ('Challenger Pro League', 'Bélgica'),
  ('Liga 1', 'Peru'), ('Liga 2', 'Peru'),
  ('Botola Pro', 'Marrocos'), ('Botola 2', 'Marrocos'),
  ('Ligue 1', 'Tunísia'), ('Ligue 2', 'Tunísia'),
  ('Eredivisie', 'Países Baixos'), ('Eerste Divisie', 'Países Baixos'),
  ('Primera División', 'Venezuela'), ('Segunda División', 'Venezuela'),
  ('NPFL', 'Nigéria'), ('Segunda Divisão', 'Nigéria'),
  ('Persian Gulf Pro League', 'Irã'), ('Azadegan League', 'Irã'),
  ('HNL', 'Croácia'), ('Prva NL', 'Croácia'),
  ('División Profesional', 'Bolívia'), ('Nacional B', 'Bolívia'),
  ('Egyptian Premier League', 'Egito'), ('Segunda Divisão', 'Egito'),
  ('J1 League', 'Japão'), ('J2 League', 'Japão'),
  ('Superliga', 'Dinamarca'), ('1. Division', 'Dinamarca'),
  ('A-League', 'Austrália'), ('NPL', 'Austrália'),
  ('Superliga', 'Sérvia'), ('Prva Liga', 'Sérvia'),
  ('Elite One', 'Camarões'), ('Segunda Divisão', 'Camarões')
) AS v(nome, pais_nome)
JOIN paises p ON p.nome = v.pais_nome
ON CONFLICT DO NOTHING;
