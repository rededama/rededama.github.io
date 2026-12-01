# Site da Rede DAMA

Site da **Rede DAMA – Rede Dinâmica Ambiental da Mata Atlântica** (em inglês, *DAMA Network – Atlantic Forest Environmental Dynamics Network*), feito com [Quarto](https://quarto.org) e pensado para ser hospedado de graça no GitHub Pages.

> **Status:** publicado em <https://rededama.github.io> (inglês) e <https://rededama.github.io/pt/> (português). Cada envio (`push`) para a `main` republica o site automaticamente.

## Dois idiomas

O site tem duas versões geradas a partir dos mesmos arquivos:

| Versão | Endereço | Configuração | Logo |
|---|---|---|---|
| Inglês | `https://rededama.github.io/` | `_quarto-en.yml` | `assets/img/logo-en.png` (DAMA Network) |
| Português | `https://rededama.github.io/pt/` | `_quarto-pt.yml` | `assets/img/logo-pt.png` (Rede DAMA) |

Cada idioma tem seu próprio menu, rodapé e logo, e um link no menu leva à mesma página no outro idioma. Para que o português passe a ser a versão principal (na raiz do site), basta trocar os `output-dir` dos dois arquivos de perfil e o `default` em `_quarto.yml`.

**Como os textos são organizados nas páginas:** cada página `.qmd` traz os dois idiomas.

- No cabeçalho (YAML), o título e a descrição em inglês ficam em `title` e `description`, e em português em `title-pt` e `description-pt`.
- No corpo, cada trecho aparece duas vezes:

```markdown
::: {.content-visible when-profile="en"}
Text in English.
:::

::: {.content-visible when-profile="pt"}
Texto em português.
:::
```

Os dados (`data/*.yml`) são compartilhados pelas duas versões.

## Estrutura

```
_quarto.yml                 configuração comum (tema, idiomas)
_quarto-en.yml              menu, rodapé e logo da versão em inglês
_quarto-pt.yml              menu, rodapé e logo da versão em português
index.qmd                   página inicial
people.qmd                  mapa + diretório de membros
projects.qmd                projetos
data.qmd                    dados e catálogo de parcelas
publications.qmd            publicações (com busca)
news.qmd                    lista de notícias
join.qmd                    como participar
news/posts/<pasta>/index.qmd   uma pasta por notícia (com foto)
data/network.yml            instituições e membros  ← editar aqui
data/publications.yml       publicações             ← editar aqui
assets/                     tema (dama.scss), CSS (site.css), fontes, scripts,
                            mapa base, imagens e logos (assets/img), lang.lua
.github/workflows/publish.yml  publicação no GitHub Pages
```

Para atualizar o site, quase sempre basta editar um dos dois arquivos `.yml` ou criar uma notícia.

### Adicionar um membro
Em `data/network.yml`, encontre a instituição e acrescente em `members:`

```yaml
    - name: Nome Sobrenome
      photo: people/nome-sobrenome.jpg
      scholar: https://scholar.google.com/...
      orcid: https://orcid.org/...
      lattes: http://lattes.cnpq.br/...
```

A foto é opcional: coloque o arquivo em `assets/img/people/` (quadrado, cerca de 240 × 240 px). Sem foto, o site mostra as iniciais. As 28 fotos atuais vieram da página Team do site antigo; os outros 8 membros não tinham foto lá.

Para uma instituição nova, copie um bloco inteiro (de `- id:` até o fim dos membros) e ajuste nome, cidade, região e coordenadas. Para instituições no exterior, `place-pt` guarda o nome do lugar em português. O mapa, o diretório e a contagem da página inicial se atualizam sozinhos.

### Adicionar uma publicação
Em `data/publications.yml`, acrescente no topo (mais recentes primeiro):

```yaml
- year: 2026
  title: Título do artigo
  venue: Nome do periódico
  doi: 10.xxxx/xxxxx
  url: https://doi.org/10.xxxx/xxxxx
  authors:
    - Nome Sobrenome
    - Outro Autor
```

Os nomes de membros da rede (de `data/network.yml`) aparecem em negrito automaticamente: o site compara sobrenome e inicial do primeiro nome. Autores, periódicos e DOIs das 38 publicações atuais vieram da Crossref (api.crossref.org) e foram conferidos título a título.

### Publicar uma notícia
Crie a pasta `news/posts/AAAA-MM-nome-curto/` com a foto (opcional) e um `index.qmd`:

```markdown
---
title: "News title"
title-pt: "Título da notícia"
date: 2026-03-15
description: "One-sentence summary."
description-pt: "Uma frase de resumo."
image: photo.jpg
---

::: {.content-visible when-profile="en"}
News text.
:::

::: {.content-visible when-profile="pt"}
Texto da notícia.
:::
```

## Ver o site no seu computador

1. Instale o Quarto: <https://quarto.org/docs/get-started/>
2. Na pasta do projeto:
   - `quarto preview` abre a versão em inglês;
   - `quarto preview --profile pt` abre a versão em português.

   O site se atualiza a cada alteração salva.
3. Para gerar o site completo (as duas versões em `_site/`), rode **nesta ordem**:

   ```
   quarto render --profile en
   quarto render --profile pt
   ```

   A ordem importa: a versão em inglês limpa a pasta `_site/` antes de ser gerada.

Esta prévia foi gerada com o Quarto 1.11.

## Publicação

O site é publicado pelo GitHub Actions (arquivo `.github/workflows/publish.yml`), que gera as duas versões e as envia ao GitHub Pages a cada envio (`push`) para a `main`. Também dá para publicar manualmente: aba **Actions → Publish site → Run workflow**. A configuração está em **Settings → Pages → Build and deployment → Source: GitHub Actions**, e o repositório precisa continuar **público** para o GitHub Pages funcionar no plano gratuito.

Domínio próprio (ex.: `rededama.org`): configure em **Settings → Pages → Custom domain** depois de registrar o domínio, e atualize `site-url` em `_quarto-en.yml` e `_quarto-pt.yml`.

## Pendências

- [ ] **Notícias**: data da segunda reunião (em discussão).
- [ ] **Projeto Forest dynamics**: coordenação, parcelas/dados e produtos (em discussão).
- [ ] **Catálogo de parcelas** (página Data).
- [ ] **Critérios de entrada** na rede (página Join).
- [ ] Revisar as traduções para o português.

## Créditos

- Fontes Alegreya e Alegreya Sans (SIL Open Font License), via Fontsource.
- Mapa: [Leaflet](https://leafletjs.com) 1.9.4 (BSD-2) e limites de países do Natural Earth (domínio público), via world-atlas.
- O gráfico da página inicial é uma parcela **ilustrativa**, gerada por simulação, não dados reais.
