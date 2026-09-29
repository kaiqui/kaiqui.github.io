---
title: "The Confused Deputy in AI Agents: A Privilege Escalation Problem"
description: "When we talk about AI security, most discussions revolve around prompt injection, jailbreaks and model alignment."
pubDate: 2026-06-15
tags: ["security", "cloud-computing", "pentesting", "claude", "ai"]
lang: en
translationKey: confused-deputy-em-agentes-de-ia
---

When we talk about AI security, most discussions revolve around prompt injection, jailbreaks and model alignment.

Those risks are real, but they may not be the most interesting ones.

As AI agents start to interact with APIs, databases, corporate systems, cloud platforms and internal tools, a classic information security problem is resurfacing in a new form: the Confused Deputy.

![](../../../assets/posts/confused-deputy-em-agentes-de-ia/1.png)

## What is a Confused Deputy?

The term was coined decades ago to describe situations where a highly privileged entity is tricked into performing actions on behalf of a less privileged one.

The vulnerable component was not compromised.

The permissions it used are legitimate.

The problem lies in how trust was delegated.

This pattern has shown up countless times in IAM, OAuth, service accounts, Kubernetes RBAC and integrations between applications.

Now it is starting to show up in architectures built on AI agents too.

## The new problem

In a traditional system, there is usually a clear separation between who requests an action and who is authorized to carry it out.

In agent-based systems, that separation is not always so obvious.

The agent receives information from multiple sources, interprets context, makes decisions and executes actions using the permissions it was granted.

That creates a new chain of trust:

User → Agent → Tool → Corporate System

The risk appears when information coming from less trusted sources influences decisions that will be executed with higher privileges.

## This is not a traditional exploit

The most interesting aspect of this type of vulnerability is that it doesn't depend on classic intrusion techniques.

There is no memory corruption.

There is no malware.

There is no broken authentication.

There is no model jailbreak.

There is only a flaw in how trust and privileges propagate between components.

Every part of the system works exactly as it was designed to.

And still, the outcome can be an action that should never have happened.

## Why does this matter?

Most of today's security strategies were built on three pillars:

-   Identity
-   Permission
-   Segmentation

AI agents add a fourth element:

-   Decision

It's no longer enough to know who has access.

You also need to understand how decisions are being made and which sources of information influence them.

## Lessons we can reuse

Fortunately, this isn't an entirely new problem.

Many concepts already used in Zero Trust architectures apply here:

### Least privilege

Agents should hold only the permissions strictly required to do their job.

### Explicit trust boundaries

Information coming from one system should not automatically drive actions in another system.

### Context traceability

Every decision should make it possible to identify which sources contributed to it.

### Runtime authorization

Validation shouldn't happen only when a tool is registered, but also when an action is actually executed.

## Conclusion

The next generation of AI vulnerabilities will probably have less to do with breaking models and more to do with breaking trust relationships.

The challenge won't be just protecting the model.

It will be protecting the whole ecosystem around it.

Just as we learned to secure APIs, microservices and Kubernetes environments, we'll have to learn to secure agents.

And that starts with understanding an old concept that is gaining new relevance: the Confused Deputy.
