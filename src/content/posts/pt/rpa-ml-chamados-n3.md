---
title: "Fechando chamados N3 sozinho: um RPA com um motor de ML antes da era dos LLMs"
description: "Muito antes de 'agente de IA' virar palavra da moda, montei na TIM Brasil um RPA de suporte N3 com um cérebro de regressão logística. Ele executava a tratativa, decidia se dava pra fechar e resolvia a maioria dos chamados sozinho. A história — e por que um modelo simples num arquivo resolveu."
pubDate: 2022-03-20
tags: ["machine-learning", "automation", "python", "sre"]
lang: pt
translationKey: rpa-ml-chamados-n3
---

Antes de "agente de IA" estar na boca de todo mundo, a gente já automatizava decisão. Só que era no braço, com estatística velha de guerra e um modelo que morava num arquivo `.pkl`. Esta é a história de um desses.

Na TIM Brasil, no suporte **N3**, o problema não era volume de chamado — era a **natureza** dele.

## O que é um chamado N3 (e por que ele dói)

Suporte tem camadas. O N1 atende, segue roteiro e resolve o trivial. O N2 aprofunda. O **N3 é o fundo do poço**: é para onde vai o chamado que os outros dois não conseguiram fechar. É o problema técnico de verdade — o que encosta em sistema distribuído, em integração que ninguém documentou, em provisionamento que falhou no meio, em cobrança que não bate.

No mundo telecom isso é especialmente cruel, porque um único chamado N3 pode passar por:

- o **CRM Siebel**, onde vive o cadastro e o histórico do cliente;
- os sistemas de **tarifação e faturamento**, cada um com sua regra;
- o **provisionamento** do serviço na rede;
- filas assíncronas (RabbitMQ), banco Oracle, e um punhado de integrações REST e SOAP de idades geológicas diferentes.

Ou seja: para fechar um chamado N3 com segurança, um analista precisava abrir cinco telas, cruzar informação na cabeça, executar uma sequência de ações na ordem certa e só então decidir se aquilo podia ser encerrado. Errar e fechar um chamado que não estava resolvido é pior do que não fechar: o cliente volta, irritado, e o problema reabre com juros.

Trabalho caro, repetitivo em padrão mas variado em detalhe. O tipo perfeito de coisa para automatizar — e o tipo perigoso de automatizar mal.

## Duas peças: o braço e o cérebro

A automação tinha duas metades bem separadas.

**O braço — o RPA.** A parte mecânica: logar nos sistemas, coletar os dados do chamado, executar a sequência de ações de tratativa (reprocessar, reprovisionar, corrigir um registro, disparar uma reconciliação) e, no fim, encerrar o chamado com o registro correto. RPA clássico, orquestrando telas e APIs que não foram feitas para conversar entre si.

**O cérebro — o motor de ML.** É aqui que fica interessante. O RPA sabia *executar*, mas não sabia *decidir*. Quais ações tomar? Esse chamado pode mesmo ser fechado, ou é um caso de borda que precisa de gente? Essa decisão saía de um modelo de **regressão logística**.

Nada de rede neural, nada de GPU. Regressão logística — velha, interpretável e, para uma decisão binária ("dá pra fechar / não dá") com boas features, absurdamente eficaz.

## O fluxo pré-LLM, do jeito que a gente fazia

Hoje você joga o contexto num LLM e pede a decisão. Em 2021, o ritual era outro, e tinha um charme de oficina:

1. **Engenharia de features.** Cada chamado virava um vetor de números: tipo de serviço, categoria do problema, resultado de cada ação executada, código de retorno dos sistemas, histórico do cliente, horário, e por aí vai. Metade do trabalho — e metade da inteligência — estava aqui.
2. **Treino.** Com o histórico de milhares de chamados já resolvidos (e o desfecho de cada um), treinava o modelo offline. O resultado do treino era **um arquivo**: os coeficientes daquela regressão, serializados.
3. **Uso em produção.** E era literalmente isto: o Python **importava o arquivo do modelo**, eu montava o vetor de parâmetros do chamado atual, entregava para o modelo, e ele devolvia uma probabilidade. Do outro lado, um código já preparado pegava essa saída e decidia o que fazer com ela.

```python
import joblib

modelo = joblib.load("modelo_n3.pkl")   # o "cérebro" treinado, num arquivo

def decidir(chamado):
    features = extrair_features(chamado)          # vira vetor de números
    prob = modelo.predict_proba([features])[0][1]  # confiança de "pode fechar"

    if prob >= 0.90:
        return "fechar"        # o RPA executa e encerra
    if prob >= 0.60:
        return "tratar_revisar"  # RPA executa, mas um humano confirma
    return "escalar"           # caso de borda: vai para um analista
```

O detalhe que fazia tudo funcionar sem virar desastre está naquele `if`: **um limiar de confiança**. O modelo não fechava tudo que podia. Ele só fechava sozinho o que tinha alta confiança. Na zona cinzenta, o RPA fazia a tratativa mas deixava a decisão final para um humano. E no caso de borda, escalava. Automação boa conhece os próprios limites.

## O que mudou, em números

Depois de rodar o RPA com o motor de ML no N3:

- **~78% dos chamados N3 fechados sem intervenção humana** — a grande maioria.
- **Precisão de 93%** nas decisões de fechamento (abaixo do limiar, ia para revisão ou escalava).
- **Tempo médio de tratativa** de ~38 minutos para **menos de 1 minuto** no caminho automático.
- **~12 mil chamados/mês** passando pelo motor.
- **Backlog noturno** praticamente zerado: o robô não dorme, e o plantão parou de acordar para o trivial.

E, como sempre, o número que não aparece no slide: os analistas de N3 pararam de gastar o dia com o repetitivo e passaram a atacar o que realmente exigia um humano — o caso de borda, a causa raiz, o problema novo.

## O recado

É fácil olhar para trás e achar que "antes do LLM" era a idade da pedra. Não era. A engenharia de decisão automática já estava toda lá: **features boas, um modelo simples, um limiar honesto e um sistema preparado para agir sobre a saída.** O LLM mudou a interface e a flexibilidade — mas a disciplina de decidir com confiança calibrada, escalar o que não se sabe e medir o resultado continua exatamente a mesma.

Um modelo de regressão logística num arquivo `.pkl` fechou a maioria dos chamados mais difíceis de uma operadora. Às vezes o cérebro certo é o mais simples que resolve o problema.

---

*Relato pessoal, em alto nível, da abordagem. Números ilustrativos; não reproduz código-fonte, dados ou detalhes internos de nenhum empregador.*
