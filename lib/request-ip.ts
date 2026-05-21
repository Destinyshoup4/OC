import type { NextRequest } from "next/server"

export function getClientIp(request: NextRequest): string {
  // Vercel-specific headers (production)
  const vercelForwardedFor = request.headers.get("x-vercel-forwarded-for")
  if (vercelForwardedFor) {
    const ip = vercelForwardedFor.split(",")[0]?.trim()
    if (ip) return ip
  }

  // Standard x-forwarded-for header (proxies, load balancers)
  const xForwardedFor = request.headers.get("x-forwarded-for")
  if (xForwardedFor) {
    const ip = xForwardedFor.split(",")[0]?.trim()
    if (ip) return ip
  }

  // Cloudflare
  const cfConnectingIp = request.headers.get("cf-connecting-ip")
  if (cfConnectingIp) {
    return cfConnectingIp.trim()
  }

  // Standard real-ip header
  const realIp = request.headers.get("x-real-ip")
  if (realIp) return realIp.trim()

  // Direct access to request.ip (some runtimes support this)
  // @ts-ignore - NextRequest may expose ip in some runtimes
  const directIp = (request as any).ip as string | undefined
  if (directIp) return directIp

  return "Unknown"
}


