/**
 * METADATA SCHEMA & VALIDATION ENGINE
 * 
 * Pakistan LHW Maternal & Child Health Platform
 * Strictly validates every knowledge chunk before it enters the RAG vector database.
 */

export const CHUNK_METADATA_SCHEMA = {
  chunkId: { type: 'string', required: true },
  documentId: { type: 'string', required: true },
  title: { type: 'string', required: true },
  organization: { type: 'string', required: true },
  country: { type: 'string', required: true },
  language: { type: 'string', enum: ['en', 'ur', 'bilingual'], required: true },
  topic: { type: 'string', required: true },
  subtopic: { type: 'string', required: true },
  documentType: { type: 'string', required: true },
  version: { type: 'string', required: true },
  publicationDate: { type: 'string', required: true },
  effectiveDate: { type: 'string', required: true },
  sourceUrl: { type: 'string', required: true },
  trustLevel: { type: 'number', min: 1, max: 9, required: true },
  clinical: { type: 'boolean', required: true },
  approvedForRag: { type: 'boolean', required: true },
  reviewStatus: { type: 'string', enum: ['DRAFT', 'UNDER_REVIEW', 'APPROVED', 'RETIRED'], required: true },
  reviewedBy: { type: 'string', nullable: true },
  reviewDate: { type: 'string', nullable: true },
  allowedRoles: { type: 'array', items: ['LHW', 'SUPERVISOR', 'CLINICIAN', 'ADMIN'], required: true },
  sectionHeading: { type: 'string', required: true },
  clinicalRecommendations: { type: 'array', items: 'string', required: false },
};

export function validateChunkMetadata(metadata) {
  const errors = [];

  if (!metadata.chunkId || typeof metadata.chunkId !== 'string') {
    errors.push('Missing or invalid chunkId');
  }
  if (!metadata.documentId || typeof metadata.documentId !== 'string') {
    errors.push('Missing or invalid documentId');
  }
  if (typeof metadata.trustLevel !== 'number' || metadata.trustLevel < 1 || metadata.trustLevel > 9) {
    errors.push('trustLevel must be an integer between 1 and 9');
  }
  if (metadata.trustLevel === 9 && metadata.approvedForRag) {
    errors.push('CRITICAL SAFETY VIOLATION: Level 9 unverified content cannot be approved for RAG');
  }
  if (metadata.clinical && metadata.reviewStatus !== 'APPROVED' && metadata.approvedForRag) {
    errors.push('CRITICAL SAFETY VIOLATION: Clinical chunks cannot be approved for RAG without APPROVED reviewStatus');
  }
  if (!Array.isArray(metadata.allowedRoles) || metadata.allowedRoles.length === 0) {
    errors.push('allowedRoles must be a non-empty array of permitted user roles');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}
