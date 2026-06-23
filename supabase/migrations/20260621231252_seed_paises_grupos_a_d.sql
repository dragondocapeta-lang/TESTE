/*
# Seed: Países - Grupos A a D
Insere os países dos grupos A, B, C e D do Mundial 2026.
*/

INSERT INTO paises (nome, bandeira, continente_id)
SELECT v.nome, v.bandeira, c.id
FROM (VALUES
  ('México', 'https://flagcdn.com/w640/mx.png', 'América do Norte'),
  ('Costa Rica', 'https://flagcdn.com/w640/cr.png', 'América do Norte'),
  ('Suriname', 'https://flagcdn.com/w640/sr.png', 'América do Sul'),
  ('Panamá', 'https://flagcdn.com/w640/pa.png', 'América do Norte'),
  ('Brasil', 'https://flagcdn.com/w640/br.png', 'América do Sul'),
  ('Suíça', 'https://flagcdn.com/w640/ch.png', 'Europa'),
  ('República Dominicana', 'https://flagcdn.com/w640/do.png', 'América do Norte'),
  ('Coreia do Norte', 'https://flagcdn.com/w640/kp.png', 'Ásia'),
  ('Argentina', 'https://flagcdn.com/w640/ar.png', 'América do Sul'),
  ('Portugal', 'https://flagcdn.com/w640/pt.png', 'Europa'),
  ('Montenegro', 'https://flagcdn.com/w640/me.png', 'Europa'),
  ('Estados Unidos', 'https://flagcdn.com/w640/us.png', 'América do Norte'),
  ('Itália', 'https://flagcdn.com/w640/it.png', 'Europa'),
  ('Chile', 'https://flagcdn.com/w640/cl.png', 'América do Sul'),
  ('Turquia', 'https://flagcdn.com/w640/tr.png', 'Europa'),
  ('Mongólia', 'https://flagcdn.com/w640/mn.png', 'Ásia')
) AS v(nome, bandeira, continente_nome)
JOIN continentes c ON c.nome = v.continente_nome
ON CONFLICT DO NOTHING;
