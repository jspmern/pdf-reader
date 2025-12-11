# PDF Reader RAG System

## Overview
This project implements a **Retrieval-Augmented Generation (RAG)** system for querying PDF and Excel documents using Large Language Models (LLMs) and vector search. It allows users to upload documents, automatically chunk and embed their content, store embeddings in Pinecone, and answer user questions by retrieving relevant document chunks and sending them to an LLM (like OpenAI GPT).

---

## Features
- **File Upload:** Upload PDF and Excel files via an API endpoint.
- **Document Chunking:** Splits documents into overlapping text chunks for better context.
- **Embeddings:** Uses OpenAI embeddings to vectorize document chunks.
- **Vector Database:** Stores and retrieves embeddings using Pinecone.
- **RAG Pipeline:** Answers user questions by retrieving relevant chunks and sending them to an LLM.
- **Error Handling:** Robust error handling for file uploads, missing files, and API keys.
- **Environment Configuration:** Uses `.env` for API keys and configuration.

---

## Prerequisites
- Node.js (v18+ recommended)
- npm
- Pinecone account ([get API key here](https://app.pinecone.io))
- OpenAI account ([get API key here](https://platform.openai.com/account/api-keys))

---

## Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/yourusername/pdf-reader-rag.git
   cd pdf-reader-rag
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   Create a `.env` file in the project root:
   ```env
   OPENAI_API_KEY=your-openai-api-key
   PINECONE_API_KEY=your-pinecone-api-key
   ```

---

## Project Structure
```
pdf-reader/
├── src/
│   ├── controller/
│   │   └── uploadController.js
│   ├── rag/
│   │   └── rag.js
│   ├── router/
│   │   └── chatRouter.js
│   ├── utils/
│   │   └── upload.js
│   └── app.js
├── tmp/
│   └── my-uploads/
├── .env
├── package.json
└── README.md
```

---

## Usage

### 1. **Start the Server**
```bash
npm start
```
or
```bash
node src/app.js
```

### 2. **Upload a PDF or Excel File**
Use Postman or `curl`:
```bash
curl -F "file=@/path/to/your/document.pdf" http://localhost:8000/upload
```

### 3. **How the RAG Pipeline Works**

#### a. **File Upload**
- The file is saved to `tmp/my-uploads/`.
- The filename is passed to the RAG pipeline.

#### b. **Chunking and Embedding**

```js
import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { OpenAIEmbeddings } from "@langchain/openai";
import path from "path";

export const loadPdfHandler = async (filename) => {
  const contentUrl = path.join(process.cwd(), "tmp", "my-uploads", filename);
  const loader = new PDFLoader(contentUrl, { splitPages: false });
  const docs = await loader.load();

  const textSplitter = new RecursiveCharacterTextSplitter({
    chunkSize: 600,
    chunkOverlap: 200,
  });
  const allSplits = await textSplitter.splitDocuments(docs);
  // ...send to embedding and vector store
};
```

#### c. **Embedding and Storing in Pinecone**

```js
import { Pinecone as PineconeClient } from "@pinecone-database/pinecone";
import { PineconeStore } from "@langchain/pinecone";

const embeddings = new OpenAIEmbeddings({ model: "text-embedding-3-small" });
const pinecone = new PineconeClient({ apiKey: process.env.PINECONE_API_KEY });
const pineconeIndex = pinecone.Index("pdf-index");
const vectorStore = new PineconeStore(embeddings, { pineconeIndex, maxConcurrency: 5 });

await vectorStore.addDocuments(
  allSplits.map((chunk, i) => ({
    id: `chunk-${i}`,
    content: chunk.pageContent,
    embedding: vectors[i],
  }))
);
```

#### d. **Querying the RAG System**

```js
const question = "What is the main topic of the PDF?";
const questionEmbedding = await embeddings.embedQuery(question);
const results = await vectorStore.similaritySearchVectorWithScore(questionEmbedding, 3);
const context = results.map(r => r.document.content).join("\n---\n");

const llmPrompt = `Answer the question based on the context below:\n\n${context}\n\nQuestion: ${question}`;
// Send llmPrompt to your LLM (e.g., OpenAI GPT)
```

---

## API Endpoints

- `POST /upload` — Upload a PDF or Excel file.
- `POST /chat` — Ask a question about the uploaded document.

---

## Best Practices & Tips
- **Chunk Size & Overlap:** Adjust `chunkSize` and `chunkOverlap` for your document type. More overlap preserves context but increases storage.
- **Error Handling:** Always check for missing files and invalid uploads.
- **Security:** Validate file types and limit file size in production.
- **Environment:** Never commit your `.env` file or API keys to version control.

---

## Learning Resources
- [LangChain Documentation](https://js.langchain.com/docs/)
- [Pinecone Docs](https://docs.pinecone.io/)
- [OpenAI API Docs](https://platform.openai.com/docs/api-reference)
- [Retrieval-Augmented Generation (RAG) Paper](https://arxiv.org/abs/2005.11401)

---

## Contributing
Pull requests are welcome! For major changes, please open an issue first to discuss what you would like to change.

---

## License
[MIT](LICENSE)
