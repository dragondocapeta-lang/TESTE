/*
# Seed: Países - Grupos E a H
Insere os países dos grupos E, F, G e H do Mundial 2026.
*/

INSERT INTO paises (nome, bandeira, continente_id)
SELECT v.nome, v.bandeira, c.id
FROM (VALUES
  ('Alemanha', 'https://flagcdn.com/w640/de.png', 'Europa'),
  ('Uruguai', 'https://flagcdn.com/w640/uy.png', 'América do Sul'),
  ('Zâmbia', 'https://flagcdn.com/w640/zm.png', 'África'),
  ('Malásia', 'https://flagcdn.com/w640/my.png', 'Ásia'),
  ('França', 'https://flagcdn.com/w640/fr.png', 'Europa'),
  ('Paraguai', 'https://flagcdn.com/w640/py.png', 'América do Sul'),
  ('Geórgia', 'https://flagcdn.com/w640/ge.png', 'Europa'),
  ('Canadá', 'https://flagcdn.com/w640/ca.png', 'América do Norte'),
  ('Inglaterra', 'https://flagcdn.com/w640/gb.png', 'Europa'),
  ('Colômbia', 'https://flagcdn.com/w640/co.png', 'América do Sul'),
  ('Gana', 'https://flagcdn.com/w640/gh.png', 'África'),
  ('Síria', 'https://flagcdn.com/w640/sy.png', 'Ásia'),
  ('Espanha', 'https://flagcdn.com/w640/es.png', 'Europa'),
  ('Equador', 'https://flagcdn.com/w640/ec.png', 'América do Sul'),
  ('Argélia', 'https://flagcdn.com/w640/dz.png', 'África'),
  ('Nova Zelândia', 'https://flagcdn.com/w640/nz.png', 'Oceania')
) AS v(nome, bandeira, continente_nome)
JOIN continentes c ON c.nome = v.continente_nome
ON CONFLICT DO NOTHING;
