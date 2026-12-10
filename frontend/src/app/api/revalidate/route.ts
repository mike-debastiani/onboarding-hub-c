import {revalidateTag} from 'next/cache'
import {type NextRequest, NextResponse} from 'next/server'
import {parseBody} from 'next-sanity/webhook'
import {createRateLimiter} from '@/lib/rate-limit'
import {ONBOARDING_CACHE_TAG} from '@/sanity/lib/onboardings'

type WebhookPayload = {_type?: string}

// 10 Anfragen pro Minute und Absender. Ein Publish löst genau einen Aufruf aus.
const isAllowed = createRateLimiter({limit: 10, windowMs: 60_000})

/**
 * Webhook von Sanity nach jedem Publish (CMS-05, SEC-07).
 * Prüft die Signatur mit SANITY_REVALIDATE_SECRET und macht danach nur den
 * Cache-Tag «onboarding» ungültig. Ohne gültige Signatur passiert nichts.
 */
export async function POST(request: NextRequest) {
  const sender = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unbekannt'
  if (!isAllowed(sender)) {
    return NextResponse.json({message: 'Zu viele Anfragen'}, {status: 429})
  }

  const secret = process.env.SANITY_REVALIDATE_SECRET
  if (!secret) {
    // Ohne Secret würde parseBody die Signatur gar nicht prüfen. Darum hart abbrechen.
    console.error('SANITY_REVALIDATE_SECRET ist nicht gesetzt.')
    return NextResponse.json({message: 'Server nicht konfiguriert'}, {status: 500})
  }

  let parsed: Awaited<ReturnType<typeof parseBody<WebhookPayload>>>
  try {
    parsed = await parseBody<WebhookPayload>(request, secret)
  } catch {
    return NextResponse.json({message: 'Ungültige Anfrage'}, {status: 400})
  }

  if (parsed.isValidSignature !== true) {
    return NextResponse.json({message: 'Ungültige Signatur'}, {status: 401})
  }

  // expire: 0 bedeutet: Die nächste Anfrage lädt garantiert frisch aus Sanity.
  revalidateTag(ONBOARDING_CACHE_TAG, {expire: 0})

  return NextResponse.json({revalidated: true, tag: ONBOARDING_CACHE_TAG, type: parsed.body?._type ?? null})
}
