---
title: "Custom metrics no Datadog: como economizar e onde o custo dispara sem aviso"
description: "Este é o terceiro artigo de uma série prática de cinco publicações sobre redução de custos com observabilidade. Se você já substituiu duas ou três ferramentas de monitoramento…"
pubDate: 2026-05-22
tags: ["aws", "datadog", "google-cloud-platform"]
lang: pt
translationKey: custom-metrics-no-datadog
series: { id: datadog-custo, part: 3 }
mediumUrl: https://medium.com/@kailima/custom-metrics-no-datadog-como-economizar-e-onde-o-custo-dispara-sem-aviso-7aa6cd65c0bf
---

![](../../../assets/posts/custom-metrics-no-datadog/1.png)

Este é o terceiro artigo de uma série prática de cinco publicações sobre redução de custos com observabilidade. Se você já substituiu duas ou três ferramentas de monitoramento por métricas customizadas no Datadog, sabe o valor que isso traz. Também sabe, talvez da pior forma, que a fatura pode surpreender quando o volume de séries dispara.

## Como o billing de custom metrics funciona na prática

O modelo de cobrança por custom metrics não se baseia no número de métricas que você registra, mas no número de séries temporais únicas que são ingeridas e mantidas ativas. Cada combinação de nome da métrica mais tags gera uma série distinta. Enviar checkout.latency uma vez por minuto é uma coisa. Enviar a mesma métrica com dez combinações diferentes de tags, a cada cinco segundos, é outra. O Datadog fatura pela presença ativa dessas séries, não pela intenção de uso ou pelo número de dashboards que as consomem.

É importante separar dois conceitos que costumam ser confundidos: frequência de envio e cardinalidade. A frequência define o volume de pontos ingeridos por série. A cardinalidade define quantas séries existem. No billing do Datadog, é a cardinalidade que mais pesa. Uma métrica com tags desnecessárias multiplica o custo antes mesmo de o primeiro alerta ser configurado.

## Onde custom metrics realmente economizam

Quando bem desenhadas, métricas customizadas consolidam stack, eliminam licenças fragmentadas e transformam observabilidade em insumo de decisão. Times que migraram de soluções pontuais para custom metrics no Datadog conseguiram unificar alertas, reduzir falsos positivos e definir SLOs baseados em dados reais de negócio. Uma métrica bem estruturada substitui scripts de health check, dashboards manuais e parte do monitoramento de rede. O retorno sobre o investimento aparece quando a observabilidade deixa de ser um painel estático e passa a guiar priorização, capacity planning e resposta a incidentes.

## Onde o custo escala sem aviso

O erro mais comum é tratar métrica customizada como log. Log serve para detalhe e auditoria. Métrica serve para tendência e agregação. Quando você inverte essa lógica, paga por granularidade que nunca será consultada. Os vetores de custo silencioso são claros: frequência de envio desnecessariamente alta, tags que multiplicam combinações sem agregar valor analítico, métricas duplicadas por múltiplos agentes ou integrações concorrentes, e retenção de alta resolução para dados que só seriam úteis em visão diária ou semanal.

Outro ponto que passa despercebido é a duplicação involuntária. Muitas vezes o mesmo dado é enviado via DogStatsD, via integração de cloud e via SDK da aplicação. O Datadog ingere tudo como séries distintas se as tags ou o namespace diferirem minimamente. Sem governança, o time paga três vezes pela mesma informação.

## Um caso real de ajuste

Um time de backend implementou métricas customizadas para acompanhar latência de checkout, taxa de erro por gateway e tempo de fila de processamento. Nas primeiras semanas, a cobertura foi excelente e os dashboards ganharam granularidade. No terceiro mês, a conta subiu sessenta por cento. A auditoria revelou que checkout.latency estava sendo enviada a cada dois segundos, com tags de user\_id, session\_id, endpoint\_path completo e region. Só essa métrica gerava mais de três mil séries ativas, a maioria com zero consultas nos dashboards ou alertas.

A correção envolveu três movimentos: agregação no client antes do envio, remoção de tags de alta cardinalidade substituindo endpoint\_path por route\_pattern, e redução da frequência para dez segundos com uso de distribuição para dados de cauda longa. O custo estabilizou, a visibilidade melhorou e os alertas ficaram mais silenciosos porque passaram a monitorar tendência real, não ruído de ingestão.

## Regras para manter custom metrics sob controle

1.  Revise o painel de Custom Metrics Usage mensalmente. Identifique séries com zero consultas ou zero alertas vinculados nos últimos trinta dias e desative-as.
2.  Padronize tags apenas com dimensões de negócio ou SRE. Evite user\_id, request\_id, session\_id, pod\_name ou qualquer identificador único.
3.  Agregue no lado do cliente sempre que possível. Envie médias, somas ou percentuais em vez de pontos brutos.
4.  Configure frequência de envio compatível com o tempo de detecção do seu alerta. Métrica de minuto não precisa de envio a cada segundo.
5.  Prefira métricas do tipo distribution ou histogram para dados de latência e tamanho. Elas preservam a cauda sem explodir o número de séries.
6.  Centralize a ingestão via um único ponto (agente ou gateway) e documente o namespace de cada time para evitar duplicação acidental.

Custom metrics são uma das ferramentas mais poderosas do Datadog, mas exigem disciplina de design e governança de ingestão. Tratar como dumping ground de dados é o caminho mais rápido para transformar observabilidade em despesa operacional. No próximo artigo, vou detalhar exatamente por que a cardinalidade é o fator que define se suas métricas customizadas vão gerar insight ou gerar boleto. Se você já usa tags em métricas ou está planejando a estratégia de custom metrics do seu cluster, essa discussão é obrigatória.
