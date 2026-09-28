---
title: "Tirando sua empresa da era da pedra: LangChain e Vector Store"
description: "Se sua empresa quer utilizar IA, mas não sabe como, aqui vai uma sugestão certeira e realmente útil, com múltiplas possibilidades de aplicação. Quando falamos de empresa,…"
pubDate: 2025-05-29
tags: ["vector-store", "ai", "python", "langchain", "docker"]
lang: pt
translationKey: langchain-e-vector-store
mediumUrl: https://medium.com/@kailima/tirando-sua-empresa-da-era-da-pedra-langchain-e-vector-store-aa7318d3b4fa
---

Se sua empresa quer utilizar IA, mas não sabe como, aqui vai uma sugestão certeira e realmente útil, com múltiplas possibilidades de aplicação. Quando falamos de empresa, falamos de serviços ofertados — e ofertamos para nossos clientes. Sempre falo de tecnologia, mas o intuito, no fim, é sempre sobre facilitar, nem que seja um pouco, a vida dos clientes e funcionários das empresas onde já trabalhei.

![](../../../assets/posts/langchain-e-vector-store/1.png)

**LangChain** é um framework de desenvolvimento de aplicações alimentadas pelos famosos **Large Language Models (LLM)**, onde sua função é simplificar todo o ciclo de vida de uma aplicação LLM.

Ok, mas o que ele faz de fato?! Em poucas palavras, ele deixa o desenvolvimento de soluções baseadas em LLMs **muito mais rápido**, porque simplifica a aplicação real desses serviços.

Imagine poder usar como base de dados o **Confluence, SharePoint, ServiceNow, documentações da intranet, chamados de seus clientes, FAQs**, tudo mesmo — e montar uma IA que realmente responde questões do seu mundo, potencializa a performance do colaborador e pode até ajudar seus clientes, seja com dúvidas ou oferecendo produtos melhores.

Isso é possível com o **Vector Store**, que é um banco de dados especializado em armazenar vetores. Vetores são representações numéricas de textos, imagens ou dados, gerados por modelos de embedding.

Quando você transforma um texto em um vetor (usando embeddings), consegue comparar **similaridade semântica**. Isso permite buscar textos semelhantes, não por palavras exatas, mas por significado.

Dado esse contexto, vou expor uma forma simples de aplicação utilizando **RAG — Retrieval-Augmented Generation (Geração Aumentada por Recuperação)**:

```text
[Usuário] 
   ↓ pergunta
[API] 
   ↓
[Pipeline RAG]
   ├── 🔍 Retriever → [Vector Store] (pega contexto)
   └── 🤖 LLM (gera resposta com o contexto)
   ↓
[API] 
   ↓
[Resposta]
```

### Exemplo Prático Aplicado na Empresa

Imagine que sua empresa possui vários documentos internos, como manuais de processos, regras de negócio, políticas e FAQs. Você quer que um assistente inteligente responda perguntas dos colaboradores, utilizando essas informações internas.

Abaixo, demonstro como você pode construir isso em poucos passos:

> **Ingestão dos Documentos —** *Transforma os documentos em vetores e cria o banco vetorial*

```python
from langchain_community.document_loaders import DirectoryLoader
from langchain.text_splitter import RecursiveCharacterTextSplitter
from langchain_community.vectorstores import Chroma
from langchain_community.embeddings import OllamaEmbeddings

loader = DirectoryLoader('./data', glob='**/*.txt')
documents = loader.load()

splitter = RecursiveCharacterTextSplitter(chunk_size=1000, chunk_overlap=100)
docs = splitter.split_documents(documents)

embedding = OllamaEmbeddings(model="nomic-embed-text")

vectorstore = Chroma.from_documents(
    documents=docs,
    embedding=embedding,
    persist_directory='./db'
)

vectorstore.persist()

print("Ingestão concluída com sucesso!")
```

> **Query com Pipeline RAG** *— Consulta utilizando busca semântica + LLM*

```python
from langchain_community.vectorstores import Chroma
from langchain_community.embeddings import OllamaEmbeddings
from langchain_community.llms import Ollama
from langchain.chains import RetrievalQA

embedding = OllamaEmbeddings(model="nomic-embed-text")
vectorstore = Chroma(persist_directory="./db", embedding_function=embedding)

retriever = vectorstore.as_retriever()
llm = Ollama(model="llama3")

qa = RetrievalQA.from_chain_type(llm=llm, retriever=retriever)

pergunta = "Quais são os procedimentos para análise de crédito?"
resposta = qa.invoke({"query": pergunta})

print("Resposta:", resposta['result'])
```

> **API para Expor o Serviço**

```python
from fastapi import FastAPI
from pydantic import BaseModel
from langchain_community.vectorstores import Chroma
from langchain_community.embeddings import OllamaEmbeddings
from langchain_community.llms import Ollama
from langchain.chains import RetrievalQA

embedding = OllamaEmbeddings(model="nomic-embed-text")
vectorstore = Chroma(persist_directory="./db", embedding_function=embedding)
retriever = vectorstore.as_retriever()
llm = Ollama(model="llama3")
qa = RetrievalQA.from_chain_type(llm=llm, retriever=retriever)

app = FastAPI()

class QueryRequest(BaseModel):
    question: str

class QueryResponse(BaseModel):
    answer: str

@app.post("/query", response_model=QueryResponse)
def query(req: QueryRequest):
    result = qa.invoke({"query": req.question})
    return QueryResponse(answer=result["result"])

@app.get("/health")
def health():
    return {"status": "ok"}
```

> **Dockerfile para Containerização**

```dockerfile
FROM python:3.12-slim

WORKDIR /app

COPY . /app

RUN pip install --no-cache-dir fastapi uvicorn langchain langchain-community chromadb ollama

EXPOSE 8000

CMD ["uvicorn", "api:app", "--host", "0.0.0.0", "--port", "8000"]
```

### Por Fim

Com essa abordagem, sua empresa sai da era da pedra e passa a ter uma IA que **realmente entende seus dados internos**, sem necessidade de treinar um modelo do zero. Essa solução permite agregar inteligência às operações de suporte, atendimento, compliance e produtividade interna, de forma escalável, auditável e muito mais eficiente.
