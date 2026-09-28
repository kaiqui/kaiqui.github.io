---
title: "Confused Deputy em Agentes de IA: O Problema de Escalada de Privilégios"
description: "Quando falamos sobre segurança em IA, a maioria das discussões gira em torno de Prompt Injection, Jailbreaks e Alinhamento de Modelos."
pubDate: 2026-06-15
tags: ["security", "cloud-computing", "pentesting", "claude", "ai"]
lang: pt
translationKey: confused-deputy-em-agentes-de-ia
mediumUrl: https://medium.com/@kailima/confused-deputy-em-agentes-de-ia-o-problema-de-escalada-de-privil%C3%A9gios-1580482e7870
---

Quando falamos sobre segurança em IA, a maioria das discussões gira em torno de Prompt Injection, Jailbreaks e Alinhamento de Modelos.

Esses riscos são reais, mas talvez não sejam os mais interessantes.

À medida que agentes de IA passam a interagir com APIs, bancos de dados, sistemas corporativos, plataformas de cloud e ferramentas internas, um problema clássico da segurança da informação começa a reaparecer sob uma nova forma: o Confused Deputy.

![](../../../assets/posts/confused-deputy-em-agentes-de-ia/1.png)

## O que é um Confused Deputy?

O termo surgiu há décadas para descrever situações em que uma entidade com privilégios elevados é induzida a executar ações em benefício de uma entidade com menos privilégios.

O componente vulnerável não foi comprometido.

As permissões utilizadas são legítimas.

O problema está na forma como a confiança foi delegada.

Esse padrão já apareceu inúmeras vezes em sistemas de IAM, OAuth, Service Accounts, Kubernetes RBAC e integrações entre aplicações.

Agora ele começa a aparecer também em arquiteturas baseadas em agentes de IA.

## O novo problema

Em um sistema tradicional, normalmente existe uma separação clara entre quem solicita uma ação e quem tem autorização para executá-la.

Em sistemas baseados em agentes, essa separação nem sempre é tão evidente.

O agente recebe informações de múltiplas fontes, interpreta contexto, toma decisões e executa ações utilizando as permissões que lhe foram concedidas.

Isso cria uma nova cadeia de confiança:

Usuário → Agente → Ferramenta → Sistema Corporativo

O risco surge quando informações provenientes de fontes menos confiáveis influenciam decisões que serão executadas utilizando privilégios mais elevados.

## O problema não é a exploração tradicional

O aspecto mais interessante desse tipo de vulnerabilidade é que ela não depende de técnicas clássicas de invasão.

Não há exploração de memória.

Não há malware.

Não há quebra de autenticação.

Não há jailbreak do modelo.

Existe apenas uma falha na forma como confiança e privilégios são propagados entre componentes.

Cada parte do sistema funciona exatamente como foi projetada para funcionar.

Ainda assim, o resultado pode ser uma ação indevida.

## Por que isso importa?

Grande parte das estratégias de segurança atuais foi construída em torno de três pilares:

-   Identidade
-   Permissão
-   Segmentação

Agentes de IA adicionam um quarto elemento:

-   Decisão

Agora não basta saber quem possui acesso.

Também é necessário entender como decisões estão sendo tomadas e quais fontes de informação influenciam essas decisões.

## Lições que podemos aproveitar

Felizmente, não estamos diante de um problema completamente novo.

Muitos conceitos já utilizados em arquiteturas Zero Trust podem ser aplicados aqui:

### Menor Privilégio

Agentes devem possuir apenas as permissões estritamente necessárias para executar suas tarefas.

### Fronteiras Explícitas de Confiança

Informações provenientes de um sistema não devem influenciar automaticamente ações em outro sistema.

### Rastreabilidade de Contexto

Toda decisão deveria permitir identificar quais fontes contribuíram para sua execução.

### Autorização em Tempo de Execução

A validação não deve acontecer apenas quando uma ferramenta é registrada, mas também quando uma ação é efetivamente executada.

## Conclusão

A próxima geração de vulnerabilidades em IA provavelmente terá menos relação com a quebra de modelos e mais relação com a quebra de relações de confiança.

O desafio não será apenas proteger o modelo.

Será proteger todo o ecossistema ao redor dele.

Assim como aprendemos a proteger APIs, microsserviços e ambientes Kubernetes, precisaremos aprender a proteger agentes.

E isso começa entendendo um conceito antigo que está ganhando uma nova relevância: o Confused Deputy.
