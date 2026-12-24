---
title: "Document Q&A that survives a failed step"
summary: "An event-driven RAG agent. It ingests PDFs in the background as durable steps, and answers questions from the text it retrieves."
role: "Personal project"
period: "2026"
order: 5
cover: "/figures/rag-events"
coverCaption: "The two functions. Each one starts with an event, and each step's result is saved before the next begins."
stack: [Python, FastAPI, Inngest, LlamaIndex, Qdrant, OpenAI API, Pydantic, Streamlit, Docker]
metrics:
  - value: "1,000"
    label: "tokens per chunk, with an overlap of 200"
  - value: "3,072"
    label: "dimensions per embedding, compared by cosine"
  - value: "5"
    label: "chunks retrieved per question, unless you ask for more"
links:
  - label: "Code on GitHub"
    href: "https://github.com/amanparganiha/Event-Driven-RAG-Agent"
---

## The problem

Getting a long PDF ready for questions takes a parser, an embedding model and a vector database, and any of those calls can fail. In a plain script, one failure halfway through means starting again. I wanted the work to survive that.

## How it works

The Streamlit page doesn't do the work itself. It sends an event, and Inngest runs the matching function in the FastAPI app as a series of named steps.

**Ingest** starts with `rag/ingest_pdf`. The first step reads the PDF with LlamaIndex and splits it into overlapping chunks. The second embeds them with `text-embedding-3-large` and writes them to Qdrant.

**Ask** starts with `rag/query_pdf_ai`. The first step embeds the question and finds the closest chunks. The second sends only those chunks to `gpt-4o-mini`, at a low temperature, with the instruction to use nothing but the provided context. The answer comes back with the files it drew on and how many chunks it used.

## What makes it durable

Inngest saves each step's result. If the embedding call fails, only that step runs again: the PDF isn't parsed a second time.

Running a step again is only safe if it can't do harm the second time. Each chunk's id is worked out from its file name and position, so a repeat overwrites the same points instead of adding copies:

```python
ids = [
    str(uuid.uuid5(uuid.NAMESPACE_URL, name=f"{source_id}:{i}"))
    for i in range(len(chunks))
]
```

Everything that passes between steps is a Pydantic model, so a step can't hand on data in the wrong shape.

## Two ways to run it

The event-driven version is four processes: Qdrant in Docker, the FastAPI app, the Inngest dev server and the Streamlit page. Its dashboard shows every run, step and retry.

Streamlit's free hosting runs a single process, so the repository also has an `app.py` that does the same parsing, retrieval and answering in one place. It uses an in-memory vector store and the visitor's own OpenAI key, and it has no durable steps.

## Limits

- Sources are file names, not page numbers.
- The model is told to stay within the retrieved text, but nothing checks the answer afterwards. My post on [three layers that stop a RAG agent from hallucinating](/blogs/grounding-rag-against-hallucination) covers how I handled that in another project.
- If a new version of a file is shorter, the old version's last chunks stay in the store.
