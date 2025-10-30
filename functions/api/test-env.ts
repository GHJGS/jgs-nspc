/**
 * Cloudflare Pages Function to test environment variables
 * 
 * Visit: https://jgs-nspc-website.pages.dev/api/test-env
 */

interface Env {
  RESEND_API_KEY: string;
  NODE_ENV?: string;
}

export async function onRequestGet(context: { request: Request; env: Env }) {
  const { env } = context;
  const apiKey = env.RESEND_API_KEY;
  
  return new Response(
    JSON.stringify({
      hasRESEND_API_KEY: !!env.RESEND_API_KEY,
      apiKeyFound: !!apiKey,
      apiKeyLength: apiKey?.length || 0,
      apiKeyPrefix: apiKey ? apiKey.substring(0, 10) + '...' : 'none',
      nodeEnv: env.NODE_ENV || 'not set',
      allResendVars: Object.keys(env).filter(k => k.toUpperCase().includes('RESEND')),
      timestamp: new Date().toISOString()
    }),
    {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    }
  );
}

