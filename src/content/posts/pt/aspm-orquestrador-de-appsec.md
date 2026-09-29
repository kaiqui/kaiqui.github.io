---
title: "Um ASPM para reger a orquestra: como domamos o AppSec de um grupo inteiro"
description: "Doze empresas, centenas de repositórios e três scanners de segurança que ninguém olhava. A história de como construímos, na Luizalabs, um orquestrador de AppSec e um ASPM que tirou o scan do caminho crítico e a segurança da planilha."
pubDate: 2024-06-20
tags: ["appsec", "devsecops", "aspm", "security"]
lang: pt
translationKey: aspm-orquestrador-de-appsec
---

Segurança de aplicação em uma empresa só já é trabalho. Agora imagine fazer isso para **um grupo inteiro**.

Na Luizalabs, o desafio não era um produto — era um portfólio. Sob o mesmo guarda-chuva do grupo Magazine Luiza convivem times, stacks e culturas de engenharia muito diferentes: e-commerce, marketplace, logística, fintech, conteúdo. Cada empresa com seu ritmo de deploy, seu histórico de dívida técnica e sua tolerância a fricção. E, no meio, um punhado de gente de AppSec tentando responder a uma pergunta simples que ninguém conseguia responder direito: **onde estão as vulnerabilidades que importam, agora?**

## O problema não era a falta de ferramenta

Ferramenta tinha de sobra. SAST rodando aqui, SCA acolá, um secret scanner que alguém plugou num pipeline e esqueceu. O problema é que cada scanner era uma ilha: relatório próprio, formato próprio, dashboard próprio. Ninguém correlacionava nada.

O resultado é o clássico da área:

- Achados espalhados em três consoles diferentes, sem dono claro.
- Falso-positivo demais, então **os times pararam de olhar** — o pior desfecho possível para uma ferramenta de segurança.
- Métrica de verdade? Só numa planilha, atualizada na unha, sempre desatualizada.
- E quando alguém perguntava "qual o nosso MTTR de vulnerabilidade crítica?", a resposta honesta era um encolher de ombros.

Segurança que ninguém olha não é segurança. É teatro.

## A ideia: um maestro, não mais um músico

Em vez de comprar o quarto scanner, decidimos construir um **maestro**: uma plataforma que orquestra os scanners que já existiam, normaliza o que eles cospem e transforma isso em algo que um humano — e um pipeline — consegue usar.

Duas peças:

1. **Um orquestrador** — uma API que dispara SAST, SCA e secret detection de forma padronizada, em **modo síncrono** (bloqueando o merge quando o risco justifica) ou **assíncrono** (rodando por fora, sem segurar o build de quem só quer subir um ajuste de CSS).
2. **Um ASPM** (Application Security Posture Management) — a camada que recebe tudo, deduplica, prioriza por risco real e mostra, empresa por empresa, repositório por repositório, qual é a postura de segurança naquele instante.

O truque mental foi parar de tratar segurança como um portão e passar a tratá-la como **um fluxo observável**.

## O modo assíncrono foi o que destravou a adoção

Essa foi a decisão que mudou o jogo. Todo scanner de segurança nasce querendo ser síncrono — rodar dentro do pipeline, segurar o deploy até dar o veredito. É tentador e, para a vulnerabilidade crítica certa, é o correto.

Mas aplicar isso a tudo é como colocar um detector de metais na porta de casa: no começo todo mundo passa, depois todo mundo acha um jeito de desviar. Scan que trava build de repositório de baixo risco vira scan desligado.

Então separamos os dois caminhos:

- **Síncrono** só para o que realmente justifica travar: secret vazando, dependência com CVE crítico conhecido, o punhado de regras que ninguém discute.
- **Assíncrono** para o resto: o scan roda por fora, o resultado cai no ASPM, e o time recebe a priorização sem ter esperado nada. O caminho crítico do build ficou **~8 minutos mais leve** — e, de repente, ninguém mais queria burlar a segurança, porque ela tinha parado de atrapalhar.

Menos fricção, mais sinal. É quase sempre esse o trade-off certo em AppSec.

## Correção automática: o ASPM que também conserta

Mostrar o problema é metade do caminho. A parte que os times de verdade sentem é a correção.

Boa parte das vulnerabilidades de um portfólio grande é chata e repetitiva: dependência desatualizada com correção conhecida. Para essas, o ASPM não só apontava — ele **abria o pull request** com o bump, rodava a pipeline de segurança de novo por cima e entregava a correção pronta para revisão. O desenvolvedor aprovava; a máquina fazia o resto.

Não é mágica, e não resolve tudo — lógica de negócio insegura nenhum bot conserta sozinho. Mas tirar da frente o volume repetitivo libera as pessoas para o que exige cabeça.

## A stack

Nada de exótico, e essa foi uma escolha consciente — a plataforma precisava ser mantida por um time pequeno:

- **Backend em Node.js**: a API de orquestração, a fila de execução assíncrona e os conectores para cada scanner e para o SCM.
- **Front em React**: o ASPM em si, os dashboards por empresa e por repositório, a fila de triagem e a visão de tendência que finalmente aposentou a planilha.

O desenho é deliberadamente boba: recebe evento, dispara scan, normaliza achado, prioriza, notifica, e — quando dá — corrige. A inteligência está na normalização e na priorização, não na arquitetura.

## O que mudou, em números

Depois de rodar o orquestrador e o ASPM nas empresas do grupo:

- **Cobertura de scan:** de **45% para 98%** dos repositórios ativos.
- **MTTR de vulnerabilidade:** de **41 para 9 dias**.
- **Correção automática:** **34%** das vulnerabilidades de dependência resolvidas sem intervenção humana.
- **Ruído:** **−58%** de falso-positivo depois da deduplicação e da priorização por risco.
- **Alcance:** **12 empresas** do grupo e cerca de **800 repositórios** sob uma mesma visão.

Mas o número de que mais me orgulho não está nessa lista: **os times voltaram a abrir o dashboard.** A segurança saiu da planilha e virou parte do fluxo — e essa é a métrica que sustenta todas as outras.

## O recado

Quando a segurança escala para muitas empresas, o gargalo raramente é a ferramenta. É a **falta de um lugar único** onde os dados fazem sentido e onde a correção começa. Um bom ASPM não é mais um scanner: é o maestro que faz os que você já tem tocarem juntos — e, de vez em quando, rege a correção também.

---

*Relato pessoal, em alto nível, da abordagem. Números ilustrativos; não reproduz código-fonte, dados ou detalhes internos de nenhum empregador.*
