import { preloadInterstitial, showInterstitialAwaitingDismiss } from '~ads/yandexInterstitial';

/** First completed add can show; then at most once per cooldown. */
const MIN_MS_BETWEEN_SHOWS = 120_000;

let lastShownAt = 0;

export function scheduleInterstitialPreload(delayMs = 2500): () => void {
  const t = setTimeout(() => {
    void preloadInterstitial();
  }, delayMs);
  return () => clearTimeout(t);
}

/** Call after a successful purchase/sale is saved — not on failure, not on cold start. */
export async function maybeInterstitialAfterAssetSave(skipAds = false): Promise<void> {
  if (skipAds) return;
  if (lastShownAt > 0 && Date.now() - lastShownAt < MIN_MS_BETWEEN_SHOWS) return;

  lastShownAt = Date.now();
  await showInterstitialAwaitingDismiss();
}
