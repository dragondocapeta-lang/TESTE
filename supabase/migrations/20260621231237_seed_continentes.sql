/*
# Seed: Continentes
Insere os 6 continentes do mundo.
*/

INSERT INTO continentes (nome) VALUES
('África'),
('Ásia'),
('Europa'),
('América do Norte'),
('América do Sul'),
('Oceania')
ON CONFLICT (nome) DO NOTHING;