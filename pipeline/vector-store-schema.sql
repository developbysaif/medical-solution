-- ============================================================================
-- POSTGRESQL + PGVECTOR SCHEMA FOR PAKISTAN LHW MCH PLATFORM
-- Vector Database for RAG Knowledge Retrieval & Clinical Governance
-- ============================================================================

-- Enable pgvector extension
CREATE EXTENSION IF NOT EXISTS vector;

-- 1. Document Registry Table
CREATE TABLE IF NOT EXISTS official_documents (
    document_id VARCHAR(64) PRIMARY KEY,
    title TEXT NOT NULL,
    organization VARCHAR(128) NOT NULL,
    country VARCHAR(64) NOT NULL,
    trust_level INT NOT NULL CHECK (trust_level BETWEEN 1 AND 9),
    topic VARCHAR(128) NOT NULL,
    document_type VARCHAR(64) NOT NULL,
    version VARCHAR(64) NOT NULL,
    publication_date DATE NOT NULL,
    effective_date DATE NOT NULL,
    source_url TEXT NOT NULL,
    is_clinical BOOLEAN NOT NULL DEFAULT FALSE,
    approved_for_rag BOOLEAN NOT NULL DEFAULT FALSE,
    review_status VARCHAR(32) NOT NULL CHECK (review_status IN ('DRAFT', 'UNDER_REVIEW', 'APPROVED', 'RETIRED')),
    reviewed_by VARCHAR(128),
    review_date DATE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2. Knowledge Chunks with Vector Embeddings (1536-dimensional e.g. text-embedding-3-small)
CREATE TABLE IF NOT EXISTS knowledge_chunks (
    chunk_id VARCHAR(64) PRIMARY KEY,
    document_id VARCHAR(64) REFERENCES official_documents(document_id) ON DELETE CASCADE,
    section_heading TEXT NOT NULL,
    content TEXT NOT NULL,
    content_urdu TEXT,
    trust_level INT NOT NULL CHECK (trust_level BETWEEN 1 AND 9),
    is_clinical BOOLEAN NOT NULL DEFAULT FALSE,
    approved_for_rag BOOLEAN NOT NULL DEFAULT FALSE,
    review_status VARCHAR(32) NOT NULL CHECK (review_status IN ('DRAFT', 'UNDER_REVIEW', 'APPROVED', 'RETIRED')),
    allowed_roles TEXT[] NOT NULL DEFAULT ARRAY['LHW', 'SUPERVISOR', 'CLINICIAN', 'ADMIN'],
    tags TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
    embedding vector(1536), -- Vector representation for cosine similarity
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Index for Fast HNSW Vector Cosine Similarity Search
CREATE INDEX IF NOT EXISTS knowledge_chunks_embedding_hnsw_idx 
ON knowledge_chunks USING hnsw (embedding vector_cosine_ops)
WITH (m = 16, ef_construction = 64);

-- Auxiliary Filter Indices
CREATE INDEX IF NOT EXISTS idx_chunks_approved_clinical 
ON knowledge_chunks (approved_for_rag, is_clinical, review_status);

CREATE INDEX IF NOT EXISTS idx_chunks_trust_level 
ON knowledge_chunks (trust_level);

-- 3. RAG Query Audit & Citation Log Table
CREATE TABLE IF NOT EXISTS rag_query_audit_logs (
    log_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id VARCHAR(64) NOT NULL,
    user_role VARCHAR(32) NOT NULL,
    query_text TEXT NOT NULL,
    retrieved_chunk_ids TEXT[] NOT NULL,
    top_source_document_id VARCHAR(64) NOT NULL,
    top_trust_level INT NOT NULL,
    safety_check_passed BOOLEAN NOT NULL DEFAULT TRUE,
    refusal_triggered BOOLEAN NOT NULL DEFAULT FALSE,
    refusal_reason VARCHAR(64),
    response_generated TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
