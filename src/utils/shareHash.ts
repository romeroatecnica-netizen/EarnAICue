import {isValidLangCode, type LangCode} from '@/src/constants/seo';
import type {SharePayload, TrackId} from '@/src/types/course';
import {isValidTrackId} from '@/src/utils/storage';

function encodeBase64Utf8(input: string): string {
  const bytes = new TextEncoder().encode(input);
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function decodeBase64Utf8(encoded: string): string {
  const padded = encoded.replace(/-/g, '+').replace(/_/g, '/');
  const padLength = (4 - (padded.length % 4)) % 4;
  const binary = atob(padded + '='.repeat(padLength));
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

export function encodeShareHash(payload: SharePayload): string {
  const json = JSON.stringify(payload);
  return `#e=${encodeBase64Utf8(json)}`;
}

export function decodeShareHash(hash: string): Partial<SharePayload> | null {
  if (!hash || !hash.startsWith('#e=')) return null;
  const raw = hash.slice(3);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(decodeBase64Utf8(raw)) as Record<string, unknown>;
    const result: Partial<SharePayload> = {};
    if (isValidTrackId(parsed.t)) result.t = parsed.t as TrackId;
    if (typeof parsed.l === 'string' && parsed.l.length > 0) result.l = parsed.l;
    if (Array.isArray(parsed.c)) {
      result.c = parsed.c.filter((item): item is string => typeof item === 'string');
    }
    if (isValidLangCode(parsed.g as string)) result.g = parsed.g as LangCode;
    return result;
  } catch {
    return null;
  }
}

export function buildCurrentShareUrl(payload: SharePayload): string {
  const hash = encodeShareHash(payload);
  if (typeof window === 'undefined') return hash;
  const url = new URL(window.location.href);
  if (payload.g === 'en') {
    url.searchParams.delete('lang');
  } else {
    url.searchParams.set('lang', payload.g);
  }
  url.hash = hash;
  return url.toString();
}

export function buildWhatsAppShareUrl(message: string, shareUrl: string): string {
  const fullText = `${message}\n${shareUrl}`;
  return `https://wa.me/?text=${encodeURIComponent(fullText)}`;
}
