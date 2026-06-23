/*
# Seed: Países - Grupos I a L
Insere os países dos grupos I, J, K e L do Mundial 2026.
*/

INSERT INTO paises (nome, bandeira, continente_id)
SELECT v.nome, v.bandeira, c.id
FROM (VALUES
  ('Bélgica', 'https://flagcdn.com/w640/be.png', 'Europa'),
  ('Peru', 'https://flagcdn.com/w640/pe.png', 'América do Sul'),
  ('Marrocos', 'https://flagcdn.com/w640/ma.png', 'África'),
  ('Tunísia', 'https://flagcdn.com/w640/tn.png', 'África'),
  ('Países Baixos', 'https://flagcdn.com/w640/nl.png', 'Europa'),
  ('Venezuela', 'https://flagcdn.com/w640/ve.png', 'América do Sul'),
  ('Nigéria', 'https://flagcdn.com/w640/ng.png', 'África'),
  ('Irã', 'https://flagcdn.com/w640/ir.png', 'Ásia'),
  ('Croácia', 'https://flagcdn.com/w640/hr.png', 'Europa'),
  ('Bolívia', 'https://flagcdn.com/w640/bo.png', 'América do Sul'),
  ('Egito', 'https://flagcdn.com/w640/eg.png', 'África'),
  ('Japão', 'https://flagcdn.com/w640/jp.png', 'Ásia'),
  ('Dinamarca', 'https://flagcdn.com/w640/dk.png', 'Europa'),
  ('Austrália', 'https://flagcdn.com/w640/au.png', 'Oceania'),
  ('Sérvia', 'https://flagcdn.com/w640/rs.png', 'Europa'),
  ('Camarões', 'https://flagcdn.com/w640/cm.png', 'África')
) AS v(nome, bandeira, continente_nome)
JOIN continentes c ON c.nome = v.continente_nome
ON CONFLICT DO NOTHING;
