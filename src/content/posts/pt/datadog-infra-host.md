---
title: "Reduzindo a Conta do Datadog: O Que Ninguém Te Conta Sobre Infra Host"
description: "Esta é a primeira parte de uma série prática de cinco artigos sobre como manter a observabilidade robusta sem levar susto no fim do mês. Se você já recebeu uma fatura do…"
pubDate: 2026-05-16
tags: ["google-cloud-platform", "datadog", "aws", "cloud-computing"]
lang: pt
translationKey: datadog-infra-host
series: { id: datadog-custo, part: 1 }
mediumUrl: https://medium.com/@kailima/reduzindo-a-conta-do-datadog-o-que-ningu%C3%A9m-te-conta-sobre-infra-host-590a6653dd7f
---

![](../../../assets/posts/datadog-infra-host/1.png)

Esta é a primeira parte de uma série prática de cinco artigos sobre como manter a observabilidade robusta sem levar susto no fim do mês. Se você já recebeu uma fatura do Datadog e não entendeu por que o valor disparou, a resposta quase sempre tem nome e sobrenome: Infra Host.

Time de plataforma, SRE ou DevOps conhece a rotina. A equipe pede monitoramento, o agente vai para o ar, tudo fica visível. Três meses depois, o financeiro encaminha o boleto e ninguém consegue explicar a conta. O modelo de cobrança por host de infraestrutura é transparente, mas a forma como os ambientes são configurados costuma esconder armadilhas silenciosas.

## Como o Datadog conta um host

Diferente do que muitos assumem, host no Datadog não significa necessariamente um servidor físico dedicado. É qualquer identidade que envie métricas de infraestrutura por pelo menos um ciclo de faturamento. Máquinas virtuais, instâncias em cloud, nós de Kubernetes e até containers standalone que reportam CPU, memória, disco ou rede entram nessa linha.

O ponto crucial é que o Datadog cobra por presença, não por utilidade. Um host ocioso, um ambiente de desenvolvimento que só roda testes noturnos, ou um nó que saiu do cluster mas continua reportando por alguns ciclos, todos contam da mesma forma. Se você não segmentar, paga por todos como se fossem críticos para o negócio.

## Onde o custo escala sem aviso

O erro mais comum é tratar o agente de infraestrutura como um componente liga/desliga. Muitas organizações implantam a mesma configuração em produção, staging e desenvolvimento. O resultado é um faturamento inflado por ambientes que não precisam de telemetria contínua de sistema.

Outro ponto silencioso é a contagem de hosts fantasmas em clusters dinâmicos. Autoscalers que sobem e descem nós rapidamente, jobs efêmeros de CI/CD ou namespaces temporários podem gerar dezenas de identidades de host em poucas horas. O Datadog não diferencia um nó que rodou um workload crítico de um que só inicializou e esperou timeout. A cobrança acontece na ingestão das métricas.

## A estratégia que realmente funciona

A otimização começa com tagging obrigatória e exclusão seletiva. Se o ambiente não precisa de dashboards de CPU, disco ou rede, ele não precisa do módulo de infra ativo. O Datadog permite desligar componentes do agente via datadog.yaml ou variáveis de ambiente, e o console oferece filtros por tag para excluir ambientes inteiros do billing.

Veja uma configuração base que já evita boa parte do desperdício:

```yaml
# datadog.yaml
tags:
  - env:production
  - team:platform
  - region:us-east-1

# Desativa módulos desnecessários em ambientes não críticos
logs_enabled: false
apm_enabled: false
process_config:
  enabled: false

# No console ou via API, configure exclusão por tag
# Exemplo de política: excluir env:dev, env:staging, env:ephemeral
```

Na prática, isso significa que um pod em staging pode rodar o agente para logs ou traces sem gerar uma linha de infra host no faturamento. A granularidade importa. Em clusters Kubernetes, você também pode usar DD\_IGNORE\_AUTOMATED\_K8S\_TAGS=true para evitar que o Datadog crie hosts duplicados quando o cluster rotaciona nós rapidamente ou quando os labels do kubelet mudam de nome entre reinícios.

## Um caso real de redução

Um time de plataforma que aplicou essa segmentação partiu de cinquenta e oito hosts faturados para trinta e dois em trinta dias. O segredo não foi remover monitoramento. Foi aplicar a regra de que staging e dev só precisam de traces e logs pontuais, não de telemetria contínua de infra. O custo caiu quase pela metade sem comprometer a capacidade de responder a incidentes em produção. O que mudou foi a disciplina de tratar cada ambiente com o nível de observabilidade que ele realmente exige.

## Checklist para aplicar esta semana

1.  Inventarie todos os hosts ativos no painel de usage. Filtre por tag e ambiente e identifique quais não deveriam estar na conta.
2.  Desative logs\_enabled, apm\_enabled e process\_config em ambientes que não exigem telemetria completa.
3.  Implemente tags obrigatórias (env, team, service) e configure exclusões automáticas no console ou via API.
4.  Revise clusters Kubernetes com nós efêmeros. Monitore a contagem de hosts por ciclo e ajuste host\_aliases ou DD\_KUBELET\_TLS\_VERIFY apenas quando necessário.
5.  Automatize a auditoria mensal. Crie um monitor no próprio Datadog que alerte quando o número de hosts ativos ultrapassar um threshold definido pelo time de finanças.

Observabilidade não é um interruptor. É um exercício de precisão. Pagar por host ocioso é como assinar um plano de conectividade que inclui pacotes que você nunca usa. Na próxima semana, vou abordar um dos temas mais polêmicos da série: instrumentação via sidecar em Kubernetes. Quando ela realmente economiza tempo e quando só adiciona complexidade e custo ao seu ambiente. Se você trabalha com plataformas cloud-native, essa discussão é obrigatória.
