const DEFAULT_VIEWPORT = 'width=device-width, initial-scale=1.0';
const STANDALONE_VIEWPORT = 'width=device-width, initial-scale=1.0, maximum-scale=1, user-scalable=no';
const STANDALONE_CLASS = 'app-standalone';

export function isStandaloneDisplayMode(): boolean {
  if (typeof window === 'undefined') return false;
  const standaloneMedia = window.matchMedia?.('(display-mode: standalone)').matches ?? false;
  const fullscreenMedia = window.matchMedia?.('(display-mode: fullscreen)').matches ?? false;
  const iosStandalone =
    (window.navigator as unknown as { standalone?: boolean }).standalone === true;
  return standaloneMedia || fullscreenMedia || iosStandalone;
}

function setViewportContent(content: string): void {
  let meta = document.querySelector('meta[name="viewport"]');
  if (!meta) {
    meta = document.createElement('meta');
    meta.setAttribute('name', 'viewport');
    document.head.appendChild(meta);
  }
  if (meta.getAttribute('content') !== content) {
    meta.setAttribute('content', content);
  }
}

export function initStandaloneAppBehavior(): () => void {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return () => {};
  }

  let listenersActive = false;
  const preventGesture = (e: Event) => {
    e.preventDefault();
  };

  const applyMode = () => {
    const standalone = isStandaloneDisplayMode();
    document.documentElement.classList.toggle(STANDALONE_CLASS, standalone);
    setViewportContent(standalone ? STANDALONE_VIEWPORT : DEFAULT_VIEWPORT);

    if (standalone && !listenersActive) {
      document.addEventListener('gesturestart', preventGesture, { passive: false });
      document.addEventListener('gesturechange', preventGesture, { passive: false });
      document.addEventListener('gestureend', preventGesture, { passive: false });
      listenersActive = true;
    } else if (!standalone && listenersActive) {
      document.removeEventListener('gesturestart', preventGesture);
      document.removeEventListener('gesturechange', preventGesture);
      document.removeEventListener('gestureend', preventGesture);
      listenersActive = false;
    }
  };

  applyMode();

  const mqlStandalone = window.matchMedia?.('(display-mode: standalone)');
  const mqlFullscreen = window.matchMedia?.('(display-mode: fullscreen)');
  mqlStandalone?.addEventListener?.('change', applyMode);
  mqlFullscreen?.addEventListener?.('change', applyMode);

  return () => {
    mqlStandalone?.removeEventListener?.('change', applyMode);
    mqlFullscreen?.removeEventListener?.('change', applyMode);
    if (listenersActive) {
      document.removeEventListener('gesturestart', preventGesture);
      document.removeEventListener('gesturechange', preventGesture);
      document.removeEventListener('gestureend', preventGesture);
    }
  };
}
