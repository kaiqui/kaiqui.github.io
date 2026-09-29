---
title: "Enriching Spans in Datadog: Taking Your Observability to the Next Level"
description: "In complex production environments, metrics and logs alone often aren't enough to diagnose failures quickly, understand distributed flows or extract business indicators in real time."
pubDate: 2025-05-13
tags: ["opentelemetry", "sre", "datadog", "observability"]
lang: en
translationKey: enriquecimento-de-spans-no-datadog
---

In complex production environments, metrics and logs alone often aren't enough to diagnose failures quickly, understand how distributed flows behave or extract business indicators in real time. That's where **span enrichment** in Datadog comes in, adding rich, structured context right inside the distributed trace.

![](../../../assets/posts/enriquecimento-de-spans-no-datadog/1.png)

## What are spans, and why enrich them?

In the OpenTracing/OpenTelemetry model, a **span** represents a unit of work — for example, handling an HTTP request, a database call or a pipeline step. Each trace is made of several chained spans, revealing the full flow across services.

### Benefits of span enrichment

**Faster bug diagnosis and troubleshooting**

-   Custom tags (for example, user.id, order.total, db.query) let you filter the spans that show errors or high latency.
-   Capturing the inputs and outputs of critical methods shows exactly which payload caused a failure, removing the guesswork of piecing things together from scattered logs.

**Real-time business context**

-   Metrics and traces enriched with business data (order value, customer segment, transaction type) instantly reveal usage patterns, bottlenecks and seasonality.
-   **Democratizing** these indicators helps product and operations decisions without waiting for periodic reports.

**Observability maturity**

-   Logs are essential, but isolated. Enriched spans raise your maturity level by giving you a clear end-to-end map of the flow, with events correlated automatically.
-   They let you build Service Level Objective (SLO) alerts based not only on response time but on business goals (for example, "percentage of transactions above R$1,000 served in <200 ms").

## How to add span enrichment to your library

Instead of pulling from a Maven repository, you can bring the [tracing library on GitHub](https://github.com/kaiqui/datadog-tracing-lib) straight into your project:

1.  **Add it as a submodule or clone it into your repository**

```bash
git submodule add https://github.com/kaiqui/datadog-tracing-lib.git libs/datadog-tracing-lib
```

**2\. Configure it in your build**

-   **Maven**: in pom.xml, add a module pointing to libs/datadog-tracing-lib.
-   **Gradle**: add includeBuild("libs/datadog-tracing-lib") to settings.gradle.

**3\. Annotate your methods with** **@DataDogTraceable**

```java
import io.kailima.github.datadog.annotation.DataDogTraceable;
import org.springframework.stereotype.Service;

@Service
public class OrderService {
    @DataDogTraceable(
        captureInputs = true,
        captureOutput = true,
        excludedFields = {"password", "ssn"}  // leaves out sensitive fields
    )
    public Order processOrder(OrderRequest req) {
        // business logic
    }
}
```

**4\. How it works under the hood**

-   An **AOP aspect** intercepts the calls, runs the original method and then, **asynchronously**, records input/output tags on the active span.
-   The library handles serialization with Jackson, fails silently on errors, and masks sensitive fields before sending the tags to Datadog.

### Privacy and compliance (LGPD / GDPR)

-   **Never** put sensitive data (national ID numbers, email addresses, auth tokens) in span tags.
-   Use the excludedFields parameter to leave out any unwanted field.
-   Document clearly which fields are captured, and allow capture to be turned off with @DataDogTraceable(captureInputs = false).

### A picture is worth a thousand words

![](../../../assets/posts/enriquecimento-de-spans-no-datadog/2.png)

### Wrapping up

Enriching spans in Datadog with the [kaiqui/datadog-tracing-lib](https://github.com/kaiqui/datadog-tracing-lib) library is a decisive step toward **advanced observability**. By putting business and technical context directly in the distributed trace, your team gets faster at finding bugs, resolving incidents and steering product decisions in real time. Always respect your users' privacy: filter out sensitive data and follow good compliance practices.

> *Ready for the next step in your SRE journey? Clone the repository and start instrumenting your services today!*

---

*The library shown here is a public reference implementation of my own that illustrates the approach — it is not the internal code of any employer. Approximate figures.*
