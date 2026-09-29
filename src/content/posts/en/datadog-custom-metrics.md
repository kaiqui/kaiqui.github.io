---
title: "Custom Metrics in Datadog: How to Save and Where Costs Explode Without Warning"
description: "Part three of a hands-on five-part series on cutting observability costs. Custom metrics can replace whole tools, and surprise you on the invoice when series volume takes off."
pubDate: 2026-05-22
tags: ["aws", "datadog", "google-cloud-platform"]
lang: en
translationKey: custom-metrics-no-datadog
series: { id: datadog-custo, part: 3 }
---

![](../../../assets/posts/custom-metrics-no-datadog/1.png)

This is part three of a hands-on, five-part series on cutting observability costs. If you've ever replaced two or three monitoring tools with custom metrics in Datadog, you know how much value that brings. You also know, maybe the hard way, that the invoice can surprise you when the number of series takes off.

## How custom metrics billing works in practice

Custom metrics pricing isn't based on how many metrics you register, but on how many unique time series are ingested and kept active. Every combination of metric name plus tags creates a distinct series. Sending checkout.latency once a minute is one thing. Sending the same metric with ten different tag combinations every five seconds is another. Datadog bills for the active presence of those series, not for how you intend to use them or how many dashboards read them.

It's important to separate two concepts that often get mixed up: submission frequency and cardinality. Frequency defines how many points are ingested per series. Cardinality defines how many series exist. In Datadog billing, cardinality weighs the most. A metric with unnecessary tags multiplies the cost before the first alert is even configured.

## Where custom metrics really save money

When they're well designed, custom metrics consolidate your stack, eliminate fragmented licenses and turn observability into input for decisions. Teams that moved from point solutions to custom metrics in Datadog managed to unify alerting, reduce false positives and define SLOs based on real business data. A well-structured metric replaces health-check scripts, manual dashboards and part of your network monitoring. The return shows up when observability stops being a static screen and starts guiding prioritization, capacity planning and incident response.

## Where cost grows without warning

The most common mistake is treating a custom metric like a log. Logs are for detail and auditing. Metrics are for trends and aggregation. When you flip that logic, you pay for granularity nobody will ever query. The silent cost drivers are clear: needlessly high submission frequency, tags that multiply combinations without adding analytical value, metrics duplicated by several agents or competing integrations, and high-resolution retention for data that is only useful at a daily or weekly view.

Another one that slips by is accidental duplication. The same data is often sent through DogStatsD, through a cloud integration and through the application SDK. Datadog ingests all of it as separate series if the tags or namespace differ even slightly. Without governance, the team pays three times for the same information.

## A real adjustment

A backend team added custom metrics to track checkout latency, error rate per payment gateway and processing queue time. In the first weeks, coverage was excellent and the dashboards gained granularity. By the third month, the bill had grown sixty percent. The audit showed that checkout.latency was being sent every two seconds with user\_id, session\_id, the full endpoint\_path and region as tags. That metric alone produced more than three thousand active series, most of them with zero queries from dashboards or alerts.

The fix took three moves: aggregating on the client before sending, removing high-cardinality tags by replacing endpoint\_path with route\_pattern, and lowering the frequency to ten seconds while using a distribution for long-tail data. Cost stabilized, visibility improved, and alerts got quieter because they now tracked real trends instead of ingestion noise.

## Rules to keep custom metrics under control

1.  Review the Custom Metrics Usage page every month. Find series with zero queries or zero linked alerts in the last thirty days and turn them off.
2.  Limit tags to business or SRE dimensions. Avoid user\_id, request\_id, session\_id, pod\_name or any unique identifier.
3.  Aggregate on the client side whenever possible. Send averages, sums or percentages instead of raw points.
4.  Match the submission frequency to your alert's detection window. A per-minute metric doesn't need to be sent every second.
5.  Prefer distribution or histogram metrics for latency and size data. They keep the tail without blowing up the number of series.
6.  Centralize ingestion through a single point (agent or gateway) and document each team's namespace to avoid accidental duplication.

Custom metrics are one of Datadog's most powerful tools, but they demand design discipline and ingestion governance. Treating them as a dumping ground for data is the fastest way to turn observability into an operating expense. In the next article I'll explain exactly why cardinality is what decides whether your custom metrics produce insight or just a bigger invoice. If you already use tags on metrics or are planning your cluster's custom metrics strategy, that discussion is a must.
