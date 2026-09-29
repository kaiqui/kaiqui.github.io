---
title: "Enriquecimento de Spans no Datadog: Elevando sua Observabilidade a um Novo Patamar"
description: "Em ambientes de produção complexos, contar apenas com métricas e logs muitas vezes não é suficiente para diagnosticar rapidamente falhas, entender o comportamento de fluxos…"
pubDate: 2025-05-13
tags: ["opentelemetry", "sre", "datadog", "observability"]
lang: pt
translationKey: enriquecimento-de-spans-no-datadog
mediumUrl: https://medium.com/@kailima/enriquecimento-de-spans-no-datadog-elevando-sua-observabilidade-a-um-novo-patamar-ca8352dc896a
---

Em ambientes de produção complexos, contar apenas com métricas e logs muitas vezes não é suficiente para diagnosticar rapidamente falhas, entender o comportamento de fluxos distribuídos ou extrair indicadores de negócio em tempo real. É aí que o **enriquecimento de spans** no Datadog entra em cena, fornecendo contexto rico e estruturado diretamente dentro do trace distribuído.

![](../../../assets/posts/enriquecimento-de-spans-no-datadog/1.png)

## O que são Spans e por que enriquecê-los?

No modelo OpenTracing/OpenTelemetry, um **span** representa uma unidade de trabalho — por exemplo, o processamento de uma requisição HTTP, uma chamada a banco ou um passo de um pipeline. Cada trace é composto por vários spans encadeados, revelando o fluxo completo entre serviços.

### Benefícios do enriquecimento de spans

**Diagnóstico de bugs e troubleshooting mais rápido**

-   Tags customizadas (por exemplo, user.id, order.total, db.query) permitem filtrar spans que evidenciam erros ou latências elevadas.
-   Capturar inputs e outputs de métodos críticos revela exatamente qual payload causou falha, eliminando “adivinhações” a partir de logs dispersos.

**Contexto de negócio em tempo real**

-   Métricas e traces enriquecidos com dados de negócio (valor de pedido, categoria de usuário, tipo de transação) mostram instantaneamente padrões de uso, gargalos e sazonalidades.
-   **Democratizar** esses indicadores facilita decisões de produto e operação sem esperar relatórios periódicos.

**Maturidade de Observabilidade**

-   Logs são essenciais, mas isolados. Spans enriquecidos elevam o nível de maturidade, fornecendo um mapa claro do fluxo end-to-end, com correlação automática de eventos.
-   Permite construir alertas de Service Level Objectives (SLOs) baseados não só em tempo de resposta, mas em metas de negócio (por exemplo, “percentual de transações acima de R$1.000 em <200 ms”).

## Como implementar o enriquecimento de spans em seu biblioteca

Em vez de baixar de um repositório Maven, você pode incorporar diretamente a [biblioteca de tracing no GitHub](https://github.com/kaiqui/datadog-tracing-lib) ao seu projeto:

1.  **Adicione-a como submódulo ou clone no seu repositório**

```bash
git submodule add https://github.com/kaiqui/datadog-tracing-lib.git libs/datadog-tracing-lib
```

**2\. Configure no seu build**

-   **Maven**: no pom.xml, adicione um apontando para libs/datadog-tracing-lib.
-   **Gradle**: inclua includeBuild("libs/datadog-tracing-lib") em settings.gradle.

**3\. Marque seus métodos com** **@DataDogTraceable**

```java
import io.kailima.github.datadog.annotation.DataDogTraceable;
import org.springframework.stereotype.Service;

@Service
public class OrderService {
    @DataDogTraceable(
        captureInputs = true,
        captureOutput = true,
        excludedFields = {"password", "ssn"}  // omite campos sensíveis
    )
    public Order processOrder(OrderRequest req) {
        // lógica de negócio
    }
}
```

**4\. Como funciona por baixo dos panos**

-   Um **aspecto AOP** intercepta as chamadas, executa o método original e, **assíncronamente**, registra tags de input/output no span ativo.
-   A library cuida de serialização via Jackson, fallback silencioso em caso de erro, e mascaramento de campos sensíveis antes de inserir as tags no Datadog.

### Cuidados de Privacidade e Conformidade (LGPD / GDPR)

-   **Nunca** inclua dados sensíveis (CPF, e-mail, token de autenticação) em tags de spans.
-   Utilize o parâmetro excludedFields para omitir qualquer campo indesejado.
-   Documente claramente quais campos são capturados e permita desabilitar captura via @DataDogTraceable(captureInputs = false).

### Um exemplo vale mais que mil palavras

![](../../../assets/posts/enriquecimento-de-spans-no-datadog/2.png)

### Para Finalizar

Enriquecer spans no Datadog com a biblioteca [kaiqui/datadog-tracing-lib](https://github.com/kaiqui/datadog-tracing-lib) é um passo decisivo rumo à **observabilidade de nível avançado**. Ao prover contexto de negócio e técnico diretamente no trace distribuído, sua equipe ganha velocidade para encontrar bugs, resolver incidentes e orientar decisões de produto em tempo real. Lembre-se sempre de respeitar a privacidade dos usuários, filtrando dados sensíveis e adotando boas práticas de compliance.

> *Pronto para dar o próximo passo na sua jornada de SRE? Comece hoje mesmo clonando o repositório e instrumentando seus serviços!*

---

*A biblioteca aqui é uma implementação de referência, minha e pública, que ilustra a abordagem — não é o código interno de nenhum empregador. Números ilustrativos.*
