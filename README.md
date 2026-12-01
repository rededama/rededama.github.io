# Site da Rede DAMA (versão preliminar)

Site da **Rede DAMA – Rede Dinâmica Ambiental da Mata Atlântica**, feito com [Quarto](https://quarto.org) e pensado para ser hospedado de graça no GitHub Pages.

> **Status:** prévia, ainda não publicada. Os itens marcados como *Preview note* nas páginas e a lista de pendências abaixo precisam ser resolvidos antes de publicar.

## Estrutura

```
_quarto.yml                 configuração do site (menu, rodapé, tema)
index.qmd                   página inicial
people.qmd                  mapa + diretório de membros
projects.qmd                projetos
data.qmd                    dados e catálogo de parcelas
publications.qmd            publicações (com busca)
news.qmd                    lista de notícias
join.qmd                    como participar
news/posts/<pasta>/index.qmd   uma pasta por notícia
data/network.yml            instituições e membros  ← editar aqui
data/publications.yml       publicações             ← editar aqui
assets/                     tema (dama.scss), fontes, scripts, mapa base
.github/workflows/publish.yml  publicação automática no GitHub Pages
```

O conteúdo fica em arquivos de texto. Para atualizar o site, quase sempre basta editar um dos dois arquivos `.yml` ou criar uma notícia.

### Adicionar um membro
Em `data/network.yml`, encontre a instituição e acrescente em `members:`

```yaml
    - name: Nome Sobrenome
      scholar: https://scholar.google.com/...
      orcid: https://orcid.org/...
      lattes: http://lattes.cnpq.br/...
```

Para uma instituição nova, copie um bloco inteiro (de `- id:` até o fim dos membros) e ajuste nome, cidade, região e coordenadas. O mapa, o diretório e a contagem da página inicial se atualizam sozinhos.

### Adicionar uma publicação
Em `data/publications.yml`, acrescente no topo (mais recentes primeiro):

```yaml
- year: 2026
  title: Título do artigo
  venue: Nome do periódico
  doi: 10.xxxx/xxxxx
  url: https://doi.org/10.xxxx/xxxxx
```

### Publicar uma notícia
Crie a pasta `news/posts/AAAA-MM-nome-curto/` com um `index.qmd`:

```yaml
---
title: "Título da notícia"
date: 2026-03-15
description: "Uma frase de resumo."
---

Texto da notícia.
```

## Ver o site no seu computador

1. Instale o Quarto: <https://quarto.org/docs/get-started/>
2. Na pasta do projeto, rode `quarto preview`. O site abre no navegador e se atualiza a cada alteração salva.

Esta prévia foi gerada com o Quarto 1.11.

## Publicar no GitHub Pages (quando a rede aprovar)

Os passos abaixo seguem a documentação do Quarto (<https://quarto.org/docs/publishing/github-pages.html>). Confira lá antes, porque podem mudar.

1. O repositório já existe: `rededama/rededama.github.io` (privado). Para publicar pelo plano gratuito, ele precisa ser tornado **público** (Settings → General → Danger Zone → Change visibility).
2. No seu computador, dentro da pasta, rode uma vez `quarto publish gh-pages`. Isso cria a branch `gh-pages`.
3. No GitHub, em **Settings → Pages**, escolha a branch `gh-pages` como fonte.
4. Em `.github/workflows/publish.yml`, descomente as duas linhas de `push`. A partir daí, cada envio (`push`) para a `main` republica o site automaticamente. Enquanto estiverem comentadas, a publicação só roda manualmente (aba **Actions → Quarto Publish → Run workflow**).
5. O endereço já está configurado em `_quarto.yml` (`site-url: https://rededama.github.io`).

Domínio próprio (ex.: `rededama.org`): configure em **Settings → Pages → Custom domain** depois de registrar o domínio.

## Pendências antes de publicar

- [ ] **Autores das publicações**: ainda não estão no `publications.yml`. Sugestão: manter uma biblioteca de grupo no Zotero e gerar a lista a partir dela.
- [ ] **Periódicos**: os nomes foram deduzidos dos links e precisam ser conferidos.
- [ ] **Link da publicação de 2019** sobre biomassa e modelos em nível de árvore: o DOI do site atual não parece ser de um periódico florestal; conferir.
- [ ] **Coordenadas e campus** marcados com `# campus to confirm` em `network.yml` (UDESC, USP, IFES, UFSB, UFPB, ITV, Incaper, University of California).
- [ ] **E-mail de contato** da rede (páginas Data e Join).
- [ ] **Notícias**: copiar textos completos e fotos do site atual; confirmar a data da segunda reunião.
- [ ] **Projeto Forest dynamics**: coordenação, parcelas/dados e produtos.
- [ ] **Catálogo de parcelas** (página Data).
- [ ] Decidir se o site terá versão em português.
- [ ] Remover os avisos *Preview note* das páginas.

## Créditos

- Fontes Alegreya e Alegreya Sans (SIL Open Font License), via Fontsource.
- Mapa: [Leaflet](https://leafletjs.com) 1.9.4 (BSD-2) e limites de países do Natural Earth (domínio público), via world-atlas.
- O gráfico da página inicial é uma parcela **ilustrativa**, gerada por simulação, não dados reais.
