/**
 * SEMANTIC VECTOR RETRIEVER & RAG ENGINE
 * 
 * Pakistan LHW Maternal & Child Health Platform
 * Implements role-aware, trust-filtered semantic retrieval with citation attachment.
 */

import { INGESTED_KNOWLEDGE_CHUNKS } from './document-ingestion.js';
import { TRUST_LEVELS } from './source-trust-hierarchy.js';

export class VectorRetriever {
  constructor(chunks = INGESTED_KNOWLEDGE_CHUNKS) {
    this.chunks = chunks;
  }

  /**
   * Search knowledge base with role filtering, clinical approval checks, and semantic matching
   */
  retrieve({
    query,
    userRole = 'LHW',
    language = 'en',
    topK = 3,
    minTrustLevel = 8, // Excludes Level 9 unverified content
    requireClinicalApproval = true,
  }) {
    const qLower = query.toLowerCase();
    const queryTokens = qLower.split(/\s+/).filter((t) => t.length > 2);

    // 1. Strict Governance Filter
    const eligibleChunks = this.chunks.filter((chunk) => {
      // Must be approved for RAG
      if (!chunk.approvedForRag) return false;

      // Must be marked as APPROVED
      if (requireClinicalApproval && chunk.reviewStatus !== 'APPROVED') return false;

      // Must satisfy trust level (Level 1-8 allowed; Level 9 forbidden)
      if (chunk.trustLevel > minTrustLevel) return false;

      // Must be authorized for the user's role
      if (chunk.allowedRoles && !chunk.allowedRoles.includes(userRole)) return false;

      return true;
    });

    // 2. Semantic & Keyword Relevance Scoring
    const scoredChunks = eligibleChunks.map((chunk) => {
      let score = 0;
      const textToSearch = `${chunk.title} ${chunk.subtopic} ${chunk.sectionHeading} ${chunk.content} ${chunk.tags.join(' ')}`.toLowerCase();
      const urduToSearch = (chunk.contentUrdu || '').toLowerCase();

      // Exact phrase match bonus
      if (textToSearch.includes(qLower) || urduToSearch.includes(qLower)) {
        score += 15.0;
      }

      // Token match scoring
      for (const token of queryTokens) {
        if (chunk.tags.some((t) => t.includes(token))) {
          score += 6.0;
        }
        if (chunk.title.toLowerCase().includes(token)) {
          score += 4.0;
        }
        if (chunk.sectionHeading.toLowerCase().includes(token)) {
          score += 3.0;
        }
        if (textToSearch.includes(token) || urduToSearch.includes(token)) {
          score += 1.5;
        }
      }

      // Trust Level Confidence Multiplier (Level 1 = 1.0, Level 2 = 0.95, Level 3 = 0.90)
      const trustMeta = TRUST_LEVELS[`LEVEL_${chunk.trustLevel}`];
      const trustWeight = trustMeta ? trustMeta.confidenceScore : 0.5;
      const finalScore = score * trustWeight;

      return {
        chunk,
        score: finalScore,
        trustLevelName: trustMeta ? trustMeta.name : 'Unknown Trust Level',
      };
    });

    // 3. Sort by Score descending and take Top-K
    const results = scoredChunks
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, topK);

    return results.map((res) => ({
      chunkId: res.chunk.chunkId,
      documentId: res.chunk.documentId,
      documentTitle: res.chunk.title,
      organization: res.chunk.organization,
      version: res.chunk.version,
      trustLevel: res.chunk.trustLevel,
      trustLevelName: res.trustLevelName,
      sectionHeading: res.chunk.sectionHeading,
      content: language === 'ur' && res.chunk.contentUrdu ? res.chunk.contentUrdu : res.chunk.content,
      clinicalRecommendations: res.chunk.clinicalRecommendations || [],
      sourceCitation: `${res.chunk.organization} — ${res.chunk.title} (${res.chunk.version}, ${res.chunk.sectionHeading})`,
      relevanceScore: res.score,
    }));
  }
}

export const vectorRetriever = new VectorRetriever();
