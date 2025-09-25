'use client';
 
import { createEdgeStoreProvider } from '@edgestore/react';

// Use a permissive `any` here because the EdgeStore router may be unavailable
// at build time (guarded by environment variables). This avoids type errors
// while still allowing runtime usage when EDGE_STORE_* env vars are set.
const { EdgeStoreProvider, useEdgeStore } =
  createEdgeStoreProvider<any>();
 
export { EdgeStoreProvider, useEdgeStore };