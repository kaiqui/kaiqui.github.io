---
title: "Como o MDM da Apple Realmente Funciona – e Por Que Ele Pode Ser Contornado"
description: "Você já se perguntou o que acontece nos bastidores quando um Mac corporativo “sabe” que pertence a uma empresa antes mesmo de você criar uma conta? Ou por que, mesmo após…"
pubDate: 2026-06-10
tags: ["red-team", "apple", "penetration-testing", "security"]
lang: pt
translationKey: como-o-mdm-da-apple-funciona
mediumUrl: https://medium.com/@kailima/como-o-mdm-da-apple-realmente-funciona-e-por-que-ele-pode-ser-contornado-a3047e3fabee
---

Você já se perguntou o que acontece nos bastidores quando um Mac corporativo “sabe” que pertence a uma empresa antes mesmo de você criar uma conta? Ou por que, mesmo após formatar o disco, ele ainda exige registro em um servidor? A resposta está numa camada de infraestrutura que a Apple chama de DEP – Device Enrollment Program, hoje parte do Apple Business Manager.

Este artigo não é um tutorial. É uma análise técnica de como esse mecanismo funciona, onde estão suas fragilidades arquiteturais, e o que isso nos diz sobre os limites de qualquer sistema de gerenciamento de dispositivos. Parte das conclusões aqui vem de experimentação direta – tentativas que funcionaram, e muitas que não funcionaram, cada uma revelando algo sobre como o sistema foi projetado.

![](../../../assets/posts/como-o-mdm-da-apple-funciona/1.jpeg)

### O que é o MDM e como ele se ancora no hardware

MDM (Mobile Device Management) é um protocolo padrão da indústria que permite a organizações gerenciar dispositivos remotamente: instalar apps, aplicar políticas, fazer wipe remoto.

No ecossistema Apple, o MDM ganhou uma camada adicional chamada DEP (Device Enrollment Program). A diferença crítica: enquanto um perfil MDM comum pode ser removido pelo usuário, um perfil DEP é “supervisionado” e virtualmente imovível por design.

O vínculo acontece assim:

1\. A empresa compra o Mac diretamente da Apple ou de um revendedor autorizado

2\. O número de série do dispositivo é registrado no Apple Business Manager

3\. A Apple armazena essa associação em seus servidores – especificamente em *deviceenrollment.apple.com*

4\. Na primeira inicialização, antes mesmo de criar uma conta, o Setup Assistant consulta esse endpoint

5\. Se o serial estiver registrado, o Mac baixa e aplica o perfil MDM automaticamente

O ponto crucial: esse vínculo existe nos servidores da Apple, não no disco. Formatar o SSD não resolve, porque o Mac consulta a Apple na próxima inicialização e recebe o perfil novamente.

### A cadeia de validação local – e onde ela falha

Além da consulta remota, o macOS mantém uma série de arquivos locais que controlam o estado do enrollment. Eles ficam em /var/db/ConfigurationProfiles/Settings/ e funcionam como flags de estado:

**Arquivo — Signifiado**

.cloudConfigHasActivationRecord"Existe um perfil DEP associado a este dispositivo"  
.cloudConfigRecordFound"O servidor confirmou registro"  
.cloudConfigProfileInstalled"O perfil já foi instalado"  
.cloudConfigRecordNotFound"Nenhum registro encontrado — dispositivo livre"  
com.apple.mdm.prelogin.plistConfiguração que força a tela de MDM antes do login

O Setup Assistant lê esses arquivos em sequência. Se encontra HasActivationRecord sem ProfileInstalled, inicia o fluxo de enrollment. Se encontra RecordNotFound, pula o processo.

Na prática, manipular esses arquivos parece a solução óbvia — e de fato é uma das abordagens válidas. Mas aqui aparece a primeira camada de resiliência do sistema: **o macOS recria esses arquivos automaticamente a cada boot se conseguir contato com os servidores da Apple**. Remover o .cloudConfigHasActivationRecord e criar o .cloudConfigRecordNotFound funciona apenas se combinado com bloqueio de rede. Sem isso, o sistema simplesmente refaz o estado na próxima inicialização, como se nada tivesse acontecido.

O arquivo mais persistente de todos é o com.apple.mdm.prelogin.plist. Ele é responsável por exibir a tela de gerenciamento remoto antes mesmo do login — e o macOS tem um mecanismo dedicado para recriá-lo durante o boot, separado dos outros arquivos de flag. Deletá-lo isoladamente não resolve: ele volta. A solução efetiva requer deletá-lo **e** bloquear os endpoints remotos **e** criar os flags de spoof corretos — tudo simultaneamente, antes do próximo boot.

## O papel do SIP e por que ele é central nessa discussão

O SIP (System Integrity Protection) é a camada que protege arquivos críticos do sistema contra modificações — mesmo por processos com root. Os arquivos de ConfigurationProfiles ficam sob essa proteção.

Isso significa que, em operação normal, nem o root consegue modificá-los. Para alterá-los, é necessário desativar o SIP temporariamente — o que só é possível a partir do Recovery Mode, que por sua vez requer acesso físico à máquina.

Aqui está o design implícito da Apple: **a segurança do MDM assume que acesso físico ao Recovery Mode não está disponível para usuários não autorizados**. Quando essa premissa falha, toda a cadeia de proteção pode ser navegada.

Uma consequência prática disso: o terminal disponível durante o Setup Assistant — acessível pelo atalho Cmd+Option+Ctrl+T na tela de seleção de Wi-Fi — roda sob o usuário \_mbsetupuser, que não tem privilégios de root. Comandos como sudo, dsenableroot e su root simplesmente falham nesse contexto. A Apple deliberadamente limitou o escopo desse terminal para impedir exatamente o tipo de modificação que seria necessária para contornar o enrollment. Qualquer abordagem que dependa desse terminal está fundamentalmente limitada pelo nível de permissão desse usuário especial.

O único ambiente com root irrestrito é o terminal do Recovery Mode — e é por isso que todas as abordagens efetivas partem de lá.

## Os vetores de bypass e sua lógica

Existem essencialmente três famílias de abordagem para contornar o enrollment:

**1\. Bloqueio de rede**

Os endpoints que o macOS consulta são conhecidos e fixos. Adicioná-los ao /etc/hosts apontando para 0.0.0.0 impede que o Setup Assistant alcance os servidores da Apple:

```text
0.0.0.0 deviceenrollment.apple.com
0.0.0.0 mdmenrollment.apple.com
0.0.0.0 iprofiles.apple.com
0.0.0.0 gdmf.apple.com
```

Sozinho, esse bloqueio não resolve: o Setup Assistant detecta a falha de conectividade e exibe uma tela de erro pedindo para conectar à internet — sem opção de continuar. A tela fica em loop. O bloqueio de rede precisa ser combinado com a manipulação dos arquivos de flag para que o sistema acredite que o enrollment já foi concluído.

**2\. Spoofing de estado via filesystem**

Criar os arquivos de flag corretos engana o Setup Assistant, que assume que o processo já foi concluído sem enrollment. Como descrito acima, isso funciona apenas quando combinado com bloqueio de rede — caso contrário, o macOS sobrescreve o estado na próxima consulta ao servidor.

Há ainda um detalhe importante na estrutura de diretórios: em versões recentes do macOS com APFS, o sistema opera com dois volumes separados — o volume do sistema (Macintosh HD) e o volume de dados (Macintosh HD - Data). Alguns arquivos críticos ficam no volume do sistema, outros no volume de dados. Manipular apenas um deles sem o outro não produz efeito. Isso não é documentado pela Apple e só fica evidente na experimentação direta.

**3\. Limpeza em nível de bloco**

Ferramentas como dd e blkdiscard apagam o armazenamento em nível físico, antes do filesystem existir. Após isso, o Internet Recovery baixa uma imagem limpa do macOS sem nenhum estado anterior. Combinado com bloqueio de rede durante o setup inicial, é a abordagem mais efetiva para dispositivos com enrollment profundamente enraizado.

## A criação de usuário: o obstáculo final

Mesmo após contornar o enrollment, ainda é necessário criar uma conta de administrador para acessar o sistema. Isso expõe outra fragilidade arquitetural — desta vez, uma que dificulta o bypass em vez de facilitá-lo.

O serviço responsável por gerenciar usuários no macOS é o opendirectoryd. No Recovery Mode, ele não está em execução — e não pode ser iniciado diretamente, pois o sistema operacional exige que seja inicializado pelo launchd. Tentativas de rodar dscl sem o serviço ativo resultam em erros de eDSUnknownNodeName. Tentar iniciar o opendirectoryd manualmente retorna Must be launched by launchd e encerra imediatamente.

A solução é usar o dscl em modo offline, apontando diretamente para o banco de dados de usuários no disco:

```bash
dscl -f "/Volumes/Data/var/db/dslocal/nodes/Default" \
  localhost -create /Local/Default/Users/admin
```

Mas isso também tem uma nuance: o path exato do banco de dados varia dependendo da versão do macOS e de como o volume foi montado. Em alguns casos é private/var/db/dslocal, em outros é var/db/dslocal diretamente. Scripts genéricos que não consideram essa variação falham silenciosamente ou com erros crípticos.

## O que isso revela sobre a arquitetura

A análise desse sistema revela tensões interessantes no design de segurança:

**Confiança baseada em localização física**: O modelo de segurança assume que Recovery Mode é acessível apenas a administradores autorizados. Num ambiente corporativo controlado, isso faz sentido. Num mercado de dispositivos de segunda mão, não.

**Estado crítico em filesystem comum**: Decisões de segurança importantes são controladas por arquivos que, com as permissões certas, podem ser criados com um simples touch. A robustez do sistema depende inteiramente do SIP estar ativo e da rede estar disponível para sincronização de estado.

**Ausência de verificação criptográfica local**: O Mac não verifica localmente se o serial está vinculado a uma organização — ele pergunta para a Apple. Isso significa que qualquer mecanismo que impeça essa consulta quebra o fluxo de enrollment.

**Resiliência por redundância, não por design robusto**: O sistema é resiliente porque tem múltiplas camadas que precisam ser contornadas simultaneamente — filesystem, rede, SIP, serviços de diretório. Cada camada isolada é relativamente frágil. A segurança emerge da combinação delas, não da robustez individual de nenhuma.

## Considerações finais

O DEP é um sistema sofisticado para o contexto que foi projetado: frotas corporativas gerenciadas, com cadeia de custódia controlada desde a compra. Nesse cenário, ele funciona muito bem.

As fragilidades descritas aqui emergem quando o dispositivo sai desse contexto. O que parece uma falha de segurança é, na verdade, uma consequência de premissas de design que não se sustentam fora do ambiente para o qual o sistema foi construído.

Para profissionais de segurança, o caso é um bom estudo sobre como sistemas de controle baseados em estado local são inerentemente mais frágeis que sistemas baseados em criptografia ou atestação de hardware — e sobre como premissas de modelo de ameaça, quando não documentadas explicitamente, se tornam pontos cegos que só ficam visíveis na experimentação prática.
