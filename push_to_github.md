# Comandos para Push para GitHub

## Passos para fazer push do repositório para o GitHub

1.  **Adicionar o Remote:**
    O comando `git remote add` conecta o repositório local ao repositório no GitHub.

    ```bash
    git remote add origin https://github.com/TEU_USERNAME/PAPROJETO.git
    ```
    *Substitua `TEU_USERNAME` pelo teu nome de utilizador no GitHub.*

2.  **Renomear a Branch (opcional):**
    Garante que a branch principal está no nome correto.

    ```bash
    git branch -M main
    ```

3.  **Fazer Push:**
    Envia o código para o GitHub.

    ```bash
    git push -u origin main
    ```

## Comandos Completos (se ainda não configuraste o remote)

```bash
git init
git config user.email "dev@foradodoradar.pt"
git config user.name "Fora do Radar Developer"
git add -A
git commit -m "feat: projeto Fora do Radar com 48 países do Mundial 2026"
git remote add origin https://github.com/TEU_USERNAME/PAPROJETO.git
git branch -M main
git push -u origin main
```

## Se já tens o repositório configurado e apenas queres fazer push

```bash
git add -A
git commit -m "feat: atualizar para 48 países do Mundial 2026 + clubes fora do radar + fix GitHub Pages"
git push origin main
```

---

### Configuração do GitHub Pages

Para o site funcionar corretamente, vais às **Settings > Pages** do teu repositório no GitHub e:

1.  Selecionas **Deploy from a branch** em "Source".
2.  Escolhes a branch `main` e a pasta `root`.
3.  Clicas em **Save**.

O teu site vai estar em `https://teuusername.github.io/PAPROJETO/`. O site usa `HashRouter`, então as URLs terão um `#` (ex: `https://teuusername.github.io/PAPROJETO/#/clube/123`).
