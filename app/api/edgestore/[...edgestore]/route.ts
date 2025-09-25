import type { NextRequest } from 'next/server'

// We deliberately avoid importing @edgestore at module-eval time so the
// Next build won't fail when EDGE_STORE_* env vars are not set locally.
async function createHandler() {
  const { initEdgeStore } = await import('@edgestore/server')
  const { createEdgeStoreNextHandler } = await import('@edgestore/server/adapters/next/app')

  const es = initEdgeStore.create()
  const edgeStoreRouter = es.router({ publicFiles: es.fileBucket() })
  return createEdgeStoreNextHandler({ router: edgeStoreRouter })
}

async function missingCredsResponse() {
  return new Response(JSON.stringify({ error: 'Missing EDGE_STORE_ACCESS_KEY or EDGE_STORE_SECRET_KEY' }), { status: 500, headers: { 'content-type': 'application/json' } })
}

export async function GET(req: Request) {
  if (!process.env.EDGE_STORE_ACCESS_KEY || !process.env.EDGE_STORE_SECRET_KEY) {
    return missingCredsResponse()
  }

  try {
    const handler = await createHandler()
    return handler(req as unknown as NextRequest)
  } catch (err) {
    return new Response(JSON.stringify({ error: 'EdgeStore handler error', details: String(err) }), { status: 500, headers: { 'content-type': 'application/json' } })
  }
}

export async function POST(req: Request) {
  if (!process.env.EDGE_STORE_ACCESS_KEY || !process.env.EDGE_STORE_SECRET_KEY) {
    return missingCredsResponse()
  }

  try {
    const handler = await createHandler()
    return handler(req as unknown as NextRequest)
  } catch (err) {
    return new Response(JSON.stringify({ error: 'EdgeStore handler error', details: String(err) }), { status: 500, headers: { 'content-type': 'application/json' } })
  }
}

// Export a minimal type so other modules that import this file for types won't fail.
export type EdgeStoreRouter = unknown