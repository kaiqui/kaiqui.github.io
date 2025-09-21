// lib/articles.ts
import { articlesConfig } from './articles-config';

export interface ArticleMeta {
  id: string;
  title: string;
  subtitle: string;
  excerpt: string;
  tags: string[];
  category: string;
  publishedDate: string;
  readTime: string;
  image: string;
  author: string;
  featured?: boolean;
}

export interface Article extends ArticleMeta {
  content: string;
}

export function getAllArticles(language: 'pt' | 'en'): ArticleMeta[] {
  return articlesConfig.articles.map(article => ({
    id: article.id,
    title: article.title[language],
    subtitle: article.subtitle[language],
    excerpt: article.excerpt[language],
    tags: Array.from(article.tags),
    category: article.category,
    publishedDate: article.publishedDate,
    readTime: article.readTime,
    image: article.image,
    author: article.author,
    featured: article.featured
  }));
}

export function getArticle(slug: string, language: 'pt' | 'en'): Article | null {
  const articleConfig = articlesConfig.articles.find(a => a.id === slug);
  
  if (!articleConfig) {
    return null;
  }

  // Em um cenário real, você buscaria o conteúdo de um arquivo MDX ou MD
  // Para este exemplo, vamos usar conteúdo fixo
  const content = {
    "kubernetes-security": {
      pt: `## Introdução\n\nA segurança em Kubernetes é um tópico crítico que requer atenção especial...`,
      en: `## Introduction\n\nKubernetes security is a critical topic that requires special attention...`
    },
    "tirando-da-era-da-pedra-langchain-vector-store": {
    pt: `## Introdução

Se sua empresa quer utilizar IA, mas não sabe como, aqui vai uma sugestão prática com múltiplas possibilidades de aplicação. Quando falo de empresa, falo de serviços ofertados aos clientes — o objetivo final é sempre facilitar a vida de clientes e colaboradores por meio da tecnologia.

LangChain é um framework para desenvolver aplicações baseadas em Large Language Models (LLMs) — ele simplifica todo o ciclo de vida de uma aplicação LLM e acelera o desenvolvimento de soluções úteis em produção.

## O que o LangChain faz na prática

Em poucas palavras, LangChain torna o desenvolvimento de soluções baseadas em LLMs muito mais rápido, pois abstrai etapas como ingestão de dados, criação de contexto e orquestração do LLM.

Imagine usar como base de conhecimento o Confluence, SharePoint, ServiceNow, documentações internas, chamados, FAQs — tudo isso pode ser transformado em um assistente que entende o “mundo” da sua empresa e aumenta a produtividade de colaboradores e a qualidade do atendimento ao cliente.

## Vector Store e Embeddings

O Vector Store é um banco especializado em armazenar vetores — representações numéricas de textos, imagens ou dados geradas por modelos de embedding. Ao transformar texto em vetores, você consegue comparar similaridade semântica: busca por significado, não por palavras exatas.

## Arquitetura RAG (Retrieval-Augmented Generation)

A abordagem RAG combina busca semântica (retriever) com geração pelo LLM:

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

## Exemplo prático aplicado na empresa

Imagine que sua empresa tem documentos internos (manuais, regras, políticas, FAQs). Quer um assistente que responda perguntas dos colaboradores usando essas fontes. Exemplo de fluxo em poucos passos:

### 1) Ingestão dos documentos — cria o banco vetorial

\`\`\`python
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
\`\`\`

### 2) Query com Pipeline RAG — busca semântica + LLM

\`\`\`python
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
\`\`\`

### 3) API para expor o serviço

\`\`\`python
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
\`\`\`

### 4) Dockerfile para containerização

\`\`\`dockerfile
FROM python:3.12-slim

WORKDIR /app

COPY . /app

RUN pip install --no-cache-dir fastapi uvicorn langchain langchain-community chromadb ollama

EXPOSE 8000

CMD ["uvicorn", "api:app", "--host", "0.0.0.0", "--port", "8000"]
\`\`\`

## Conclusão

Com essa abordagem, sua empresa deixa a “era da pedra” — você obtém uma IA que entende seus dados internos sem precisar treinar um modelo do zero. A solução agrega inteligência a suporte, atendimento, compliance e produtividade interna de forma escalável, auditável e eficiente.`,
    en: `## Introduction

If your company wants to use AI but doesn't know how, here is a practical and highly useful suggestion with multiple possible applications. When I say "company", I mean the services offered to customers — the ultimate goal is to make life easier for customers and employees through technology.

LangChain is a framework for building applications powered by Large Language Models (LLMs). It simplifies the entire lifecycle of an LLM application and speeds up the development of production-ready solutions.

## What LangChain Does

In short, LangChain speeds up development of LLM-based solutions by abstracting tasks like data ingestion, context construction and LLM orchestration.

Imagine using Confluence, SharePoint, ServiceNow, internal documentation, support tickets, FAQs — everything — as a knowledge base. You can build an assistant that truly understands your company's domain, boosts employee productivity and helps customers with questions or product recommendations.

## Vector Store and Embeddings

A Vector Store is a database specialized in storing vectors — numeric representations of text, images or data produced by embedding models. By converting text into vectors, you can compare semantic similarity: you search by meaning, not by exact words.

## RAG Architecture (Retrieval-Augmented Generation)

RAG combines semantic retrieval with LLM generation:

[User]  
   ↓ question  
[API]  
   ↓  
[RAG Pipeline]  
   ├── 🔍 Retriever → [Vector Store] (gets context)  
   └── 🤖 LLM (generates answer using context)  
   ↓  
[API]  
   ↓  
[Answer]

## Practical Example Applied to a Company

Suppose your company has many internal documents (manuals, rules, policies, FAQs). You want an assistant that answers employees' questions using these sources. Here's how to build it in a few steps:

### 1) Document ingestion — create the vector database

\`\`\`python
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
\`\`\`

### 2) Query with RAG pipeline — semantic search + LLM

\`\`\`python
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
\`\`\`

### 3) API to expose the service

\`\`\`python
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
\`\`\`

### 4) Dockerfile for containerization

\`\`\`dockerfile
FROM python:3.12-slim

WORKDIR /app

COPY . /app

RUN pip install --no-cache-dir fastapi uvicorn langchain langchain-community chromadb ollama

EXPOSE 8000

CMD ["uvicorn", "api:app", "--host", "0.0.0.0", "--port", "8000"]
\`\`\`

## Final Notes

With this approach your company moves out of the "stone age" — you get an AI that understands your internal data without training a model from scratch. This solution enables scalable, auditable and efficient intelligence for support, customer service, compliance and internal productivity.`
  },
    "devsecops-iac-automation": {
    pt: `## Introdução

Infraestrutura como código (IaC) utiliza metodologia DevOps e versionamento com um modelo descritivo para definir e implantar infraestrutura como redes, máquinas virtuais, balanceadores de carga e topologias de conexão. Assim como o mesmo código-fonte sempre gera o mesmo binário, um modelo IaC gera o mesmo ambiente sempre que implementado. Essa prática é chave em DevOps e componente essencial de entrega contínua, permitindo que equipes provisionem aplicativos e infraestrutura de forma rápida e confiável em escala.

Assim como qualquer código, uma infraestrutura escrita para Terraform pode apresentar vulnerabilidades: ausência de políticas de segurança, exposição indevida de aplicações, dados sem criptografia, entre outros.

## Exemplos de Implementação Segura na AWS com Terraform

### 1 — Políticas de segurança

\`\`\`hcl
resource "aws_iam_policy" "example_policy" {
  name        = "example_policy"
  description = "Example IAM policy"
  policy = <<EOF
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": [
        "s3:GetObject",
        "s3:PutObject"
      ],
      "Resource": "arn:aws:s3:::example-bucket/*"
    }
  ]
}
EOF
}

resource "aws_iam_role" "example_role" {
  name               = "example_role"
  assume_role_policy = jsonencode({
    "Version": "2012-10-17",
    "Statement": [
      {
        "Effect": "Allow",
        "Principal": { "Service": "ec2.amazonaws.com" },
        "Action": "sts:AssumeRole"
      }
    ]
  })
}

resource "aws_iam_role_policy_attachment" "example_attachment" {
  role       = aws_iam_role.example_role.name
  policy_arn = aws_iam_policy.example_policy.arn
}
\`\`\`

Cria uma política de IAM para operações de leitura e gravação em um bucket S3, define uma role e a associa à política.

### 2 — Security Groups e Regras de Firewall

\`\`\`hcl
resource "aws_security_group" "example_security_group" {
  name        = "example_security_group"
  description = "Example security group"
  vpc_id      = aws_vpc.example_vpc.id

  ingress {
    from_port   = 80
    to_port     = 80
    protocol    = "tcp"
    cidr_blocks = ["10.0.0.0/16"]
  }

  ingress {
    from_port   = 443
    to_port     = 443
    protocol    = "tcp"
    cidr_blocks = ["10.0.0.0/16"]
  }

  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }
}

resource "aws_vpc" "example_vpc" {
  cidr_block = "10.0.0.0/16"
}
\`\`\`

Define regras de ingresso restritas à rede interna e permite tráfego de saída irrestrito.

### 3 — Criptografia

\`\`\`hcl
resource "aws_s3_bucket" "example_bucket" {
  bucket = "example-bucket"
  server_side_encryption_configuration {
    rule {
      apply_server_side_encryption_by_default {
        sse_algorithm = "AES256"
      }
    }
  }
}
\`\`\`

Cria bucket S3 com criptografia AES-256 habilitada por padrão.

## Open Policy Agent (OPA)

A OPA permite aplicar políticas como código em toda a stack (microsserviços, Kubernetes, CI/CD). Políticas são escritas em Rego:

\`\`\`rego
package terraform.compliance

deny[msg] {
  input.resource.type == "aws_security_group"
  input.resource.attributes.ingress[_].from_port > 20000
  msg = "Ingress rule allows a port greater than 20000"
}

deny[msg] {
  input.resource.type == "aws_iam_user_policy_attachment"
  not startswith(input.resource.attributes.policy_arn, "arn:aws:iam::1234567890:policy/")
  msg = "Attachment of IAM user policy must be from specific account"
}
\`\`\`

Integração no pipeline:

\`\`\`bash
terraform plan -out=tfplan
opa eval --format pretty \
  --data terraform.rego \
  --input tfplan \
  'data.terraform.compliance.deny'
\`\`\`

## Checkov

Checkov analisa IaC em Terraform, CloudFormation, Kubernetes, etc.

Exemplo vulnerável:

\`\`\`hcl
resource "aws_instance" "example" {
  ami           = "ami-example"
  instance_type = "t2.micro"
  security_group = "sg-example"
  tags = { Name = "Example Instance" }
}
\`\`\`

Saída da análise:

\`\`\`
Check: InsecureDefaultSecurityGroup
Where: main.tf:5
...
1 vulnerabilities detected.
\`\`\`

Detecta uso de security group padrão inseguro.

## Conclusão

Automatizar a análise de segurança em IaC é essencial. OPA permite definir e aplicar políticas de segurança como código, e Checkov identifica vulnerabilidades em tempo de desenvolvimento. Integrar essas ferramentas em pipelines CI/CD aumenta a conformidade, reduz riscos e garante práticas de segurança consistentes em ambientes de nuvem.
`,
    en: `## Introduction

Infrastructure as Code (IaC) applies DevOps methodology and versioning with a descriptive model to define and deploy infrastructure such as networks, virtual machines, load balancers and connection topologies. Like source code always generating the same binary, an IaC model creates the same environment every time it is applied. IaC is a key DevOps practice and a core component of continuous delivery.

As with any code, Terraform configurations can contain vulnerabilities: missing security policies, unnecessary internet exposure, unencrypted data, and more.

## Secure AWS Implementation with Terraform

### 1 — Security Policies

\`\`\`hcl
resource "aws_iam_policy" "example_policy" { ... }
resource "aws_iam_role" "example_role" { ... }
resource "aws_iam_role_policy_attachment" "example_attachment" { ... }
\`\`\`

Creates an IAM policy for S3 read/write operations, defines a role, and attaches the policy.

### 2 — Security Groups and Firewall Rules

\`\`\`hcl
resource "aws_security_group" "example_security_group" { ... }
resource "aws_vpc" "example_vpc" { ... }
\`\`\`

Restricts ingress to internal network and allows all egress traffic.

### 3 — Encryption

\`\`\`hcl
resource "aws_s3_bucket" "example_bucket" {
  bucket = "example-bucket"
  server_side_encryption_configuration {
    rule {
      apply_server_side_encryption_by_default {
        sse_algorithm = "AES256"
      }
    }
  }
}
\`\`\`

Creates an S3 bucket with default AES-256 encryption.

## Open Policy Agent (OPA)

OPA enforces policies as code across the stack. Policies are written in Rego:

\`\`\`rego
package terraform.compliance
deny[msg] { input.resource.type == "aws_security_group" ... }
deny[msg] { input.resource.type == "aws_iam_user_policy_attachment" ... }
\`\`\`

Pipeline integration:

\`\`\`bash
terraform plan -out=tfplan
opa eval --format pretty \
  --data terraform.rego \
  --input tfplan \
  'data.terraform.compliance.deny'
\`\`\`

## Checkov

Checkov scans IaC on Terraform, CloudFormation, Kubernetes, etc.

Vulnerable example:

\`\`\`hcl
resource "aws_instance" "example" {
  ami           = "ami-example"
  instance_type = "t2.micro"
  security_group = "sg-example"
  tags = { Name = "Example Instance" }
}
\`\`\`

Scan output:

\`\`\`
Check: InsecureDefaultSecurityGroup
Where: main.tf:5
...
1 vulnerabilities detected.
\`\`\`

Indicates use of an insecure default security group.

## Conclusion

Automating security analysis in IaC is critical. OPA allows defining and enforcing security policies as code, and Checkov detects vulnerabilities during development. Integrating these tools into CI/CD pipelines improves compliance, reduces risk, and ensures consistent security practices in cloud environments.
`
  }
    // Adicione conteúdo para outros artigos...
  }[slug]?.[language] || '';

  return {
    id: articleConfig.id,
    title: articleConfig.title[language],
    subtitle: articleConfig.subtitle[language],
    excerpt: articleConfig.excerpt[language],
    content,
    tags: Array.from(articleConfig.tags),
    category: articleConfig.category,
    publishedDate: articleConfig.publishedDate,
    readTime: articleConfig.readTime,
    image: articleConfig.image,
    author: articleConfig.author,
    featured: articleConfig.featured
  };
}

// Funções auxiliares para filtrar artigos
export const getArticlesByCategory = (articles: ArticleMeta[], category?: string) => {
  if (!category) return articles;
  return articles.filter((article) => article.category === category);
};

export const getFeaturedArticles = (articles: ArticleMeta[]) => {
  return articles.filter((article) => article.featured);
};

export const getAllCategories = (articles: ArticleMeta[]) => {
  return [...new Set(articles.map((article) => article.category))];
};

export const getAllTags = (articles: ArticleMeta[]) => {
  const allTags = articles.flatMap((article) => article.tags);
  return [...new Set(allTags)];
};