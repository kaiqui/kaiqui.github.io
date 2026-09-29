---
title: "Bringing Your Company Out of the Stone Age: LangChain and Vector Stores"
description: "If your company wants to use AI but doesn't know how, here's a practical, genuinely useful suggestion with many possible applications."
pubDate: 2025-05-29
tags: ["vector-store", "ai", "python", "langchain", "docker"]
lang: en
translationKey: langchain-e-vector-store
---

If your company wants to use AI but doesn't know how, here's a practical, genuinely useful suggestion with many possible applications. When we talk about a company, we're talking about the services it offers — and we offer them to our customers. I always talk about technology, but in the end the goal is always to make life a little easier for the customers and employees of the companies I've worked for.

![](../../../assets/posts/langchain-e-vector-store/1.png)

**LangChain** is a framework for building applications powered by the famous **Large Language Models (LLMs)**. Its job is to simplify the entire lifecycle of an LLM application.

OK, but what does it actually do? In short, it makes building LLM-based solutions **much faster**, because it simplifies how these services are applied in practice.

Imagine using **Confluence, SharePoint, ServiceNow, intranet docs, customer tickets, FAQs** — really anything — as your knowledge base, and building an AI that actually answers questions about your world, boosts employee performance and can even help your customers, whether by answering questions or offering better products.

That's possible with a **vector store**, a database specialized in storing vectors. Vectors are numerical representations of text, images or data, produced by embedding models.

Once you turn a piece of text into a vector (using embeddings), you can compare **semantic similarity**. That lets you find similar texts not by exact words, but by meaning.

With that context, here's a simple way to apply it using **RAG — Retrieval-Augmented Generation**:

```text
[User] 
   ↓ question
[API] 
   ↓
[RAG pipeline]
   ├── 🔍 Retriever → [Vector Store] (fetches context)
   └── 🤖 LLM (generates the answer with that context)
   ↓
[API] 
   ↓
[Answer]
```

### A practical example inside the company

Imagine your company has lots of internal documents: process manuals, business rules, policies and FAQs. You want a smart assistant that answers employees' questions using that internal information.

Here's how to build it in a few steps:

> **Document ingestion —** *Turns the documents into vectors and creates the vector database*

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

print("Ingestion completed successfully!")
```

> **Querying with the RAG pipeline** *— Semantic search + LLM*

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

question = "What are the procedures for credit analysis?"
answer = qa.invoke({"query": question})

print("Answer:", answer['result'])
```

> **An API to expose the service**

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

> **Dockerfile for containerization**

```dockerfile
FROM python:3.12-slim

WORKDIR /app

COPY . /app

RUN pip install --no-cache-dir fastapi uvicorn langchain langchain-community chromadb ollama

EXPOSE 8000

CMD ["uvicorn", "api:app", "--host", "0.0.0.0", "--port", "8000"]
```

### Final thoughts

With this approach, your company leaves the stone age behind and gets an AI that **actually understands your internal data**, without training a model from scratch. It brings intelligence to support, customer service, compliance and internal productivity in a way that's scalable, auditable and far more efficient.
