const YOUTUBE_ID_PATTERN = /^[a-zA-Z0-9_-]{11}$/;

/**
 * Extract a YouTube video ID from standard watch, short, embed, or Shorts URLs.
 */
export function extractYouTubeId(rawUrl: string): string | null {
  let parsed: URL;
  try {
    parsed = new URL(rawUrl);
  } catch {
    return null;
  }

  const host = parsed.hostname.replace(/^www\./, '').toLowerCase();
  let candidate: string | null = null;

  if (host === 'youtu.be') {
    candidate = parsed.pathname.slice(1).split('/')[0] ?? null;
  } else if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'youtube-nocookie.com') {
    if (parsed.pathname === '/watch') {
      candidate = parsed.searchParams.get('v');
    } else if (
      parsed.pathname.startsWith('/embed/') ||
      parsed.pathname.startsWith('/shorts/') ||
      parsed.pathname.startsWith('/live/')
    ) {
      candidate = parsed.pathname.split('/')[2] ?? null;
    }
  }

  if (candidate && YOUTUBE_ID_PATTERN.test(candidate)) {
    return candidate;
  }
  return null;
}

/**
 * Build a privacy-enhanced YouTube embed URL for a validated video ID.
 */
export function getYouTubeEmbedUrl(rawUrl: string): string | null {
  const id = extractYouTubeId(rawUrl);
  return id ? `https://www.youtube-nocookie.com/embed/${id}` : null;
}
