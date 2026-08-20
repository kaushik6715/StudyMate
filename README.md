# StudyMate AI — RAG-Powered Educational Assistant

> **"Upload your study materials. Ask naturally. Learn intelligently."**

StudyMate AI is an intelligent educational assistant powered by Retrieval-Augmented Generation (RAG). It transforms dense textbooks, lecture notes, syllabus slides, and revision documents into an interactive conversational study tutor with verified, grounded source citations.

---

## 🏗 Architecture & RAG Pipeline

```mermaid
flowchart TD
    subgraph Ingestion["1. Document Ingestion Pipeline"]
        A[User Uploads PDF / DOCX / TXT] --> B[Document Parser & Cleaner]
        B --> C[Page & Heading Segmentation]
        C --> D[Semantic Chunker with Overlap]
        D --> E[Vector Embedding Engine]
        E --> F[(Vector & Inverted Index Store)]
    end

    subgraph Retrieval["2. Hybrid Retrieval & Grounding Engine"]
        Q[Student Query] --> QR[Multi-Turn Query Contextualizer]
        QR --> EMB[Dense Vector Embedding]
        EMB --> SIM[Cosine Similarity Engine]
        QR --> LEX[BM25 Lexical Keyword Scorer]
        SIM & LEX --> HYB[Hybrid Score Re-ranker]
        F --> HYB
        HYB --> DEDUP[Deduplication & Top-K Cutoff]
        DEDUP --> CTX[Grounding Context Assembly]
    end

    subgraph Generation["3. Contextual Answer Synthesis"]
        CTX --> LLM[StudyMate Reasoning Engine]
        Q --> LLM
        LLM --> RESP[Grounded Educational Response]
        RESP --> CIT[Exact Source Citations & Page References]
        CIT --> UI[ChatGPT-Style Interactive UI]
    end
```

---

## ✨ Key Features

1. **Ask Anything (Grounded RAG Chat)**
   - Conversational question answering grounded strictly in uploaded course notes.
   - Exact source citations with document names, page numbers, and chunk excerpts.
   - Code blocks, mathematical formulas, and step-by-step reasoning.

2. **Explain Simply (Feynman Technique)**
   - Real-world analogies and intuitive breakdowns for complex concepts (e.g. Deadlocks, BCNF, Virtual Memory).

3. **Academic Summaries & Cheat-Sheets**
   - High-yield chapter summaries, core invariants, definitions, and quick revision notes.

4. **Exam Mode (University Question Papers)**
   - Generates structured **2-mark definitions**, **5-mark conceptuals**, **10-mark comprehensive essays**, and **MCQs** with model answer guides and scoring schemes.

5. **Interactive Quiz Arena**
   - Multiple-choice quiz generator from uploaded materials.
   - Question-by-question progression, instant validation, explanation citing sources, weak topic diagnosis, and celebratory confetti.

6. **Socratic Interactive Tutor**
   - Guided step-by-step learning that teaches one sub-concept at a time and tests comprehension before moving forward.

7. **Active Recall Flashcards**
   - 3D flip study flashcards with spaced repetition difficulty tracking.

8. **Comprehensive Document Library**
   - Drag-and-drop ingestion for PDF, DOCX, Markdown, and TXT files.
   - Visual pipeline status (`Uploading` → `Parsing` → `Chunking` → `Indexing` → `Ready`).
   - Chunk inspection drawer and 1-click sample study packs (Operating Systems, DBMS, DSA).

---

## 🛠 Technology Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS, Lucide Icons, Canvas Confetti
- **Backend**: Node.js, Express, TypeScript (`tsx`)
- **RAG & Vector Engine**: High-dimensional dense embeddings + BM25 lexical hybrid re-ranker
- **Parsing**: `pdf-parse`, `mammoth` (Word .docx), UTF-8 text extractors

---

## 🚀 Getting Started

### 1. Environment Variables

Create a `.env` file from `.env.example`:

```bash
cp .env.example .env
```

Ensure your `GEMINI_API_KEY` is provided:

```env
GEMINI_API_KEY="your_api_key_here"
```

### 2. Development

Run the development server on port 3000:

```bash
npm run dev
```

The app will be accessible at `http://localhost:3000`.

### 3. Production Build

```bash
npm run build
npm start
```
