import { useEffect, useState } from 'react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

function detectStandalone(): boolean {
  if (typeof window === 'undefined') return false;
  const standaloneMedia = window.matchMedia?.('(display-mode: standalone)').matches ?? false;
  const fullscreenMedia = window.matchMedia?.('(display-mode: fullscreen)').matches ?? false;
  const iosStandalone =
    (window.navigator as unknown as { standalone?: boolean }).standalone === true;
  return standaloneMedia || fullscreenMedia || iosStandalone;
}

function detectIOS(): boolean {
  if (typeof window === 'undefined') return false;
  const ua = window.navigator.userAgent;
  const isIOSUA = /iPhone|iPad|iPod/i.test(ua);
  const isIPadOS =
    window.navigator.platform === 'MacIntel' && window.navigator.maxTouchPoints > 1;
  return isIOSUA || isIPadOS;
}

function detectInAppBrowser(isIOS: boolean): boolean {
  if (typeof window === 'undefined') return false;
  const ua = window.navigator.userAgent;
  const knownInApp =
    /Instagram|Snapchat|FBAN|FBAV|FBIOS|FB_IAB|TikTok|BytedanceWebview|musical_ly|Twitter|Line\/|MicroMessenger|KAKAOTALK|Telegram|WhatsApp|\bwv\)/i.test(
      ua
    );
  if (knownInApp) return true;
  if (isIOS) {
    // On iOS 16.4+, Safari AND full third-party browsers support Add to Home Screen;
    // only embedded WKWebView shells lack both Safari and known browser tokens.
    const hasSafariToken = /Safari/i.test(ua);
    const isFullIOSBrowser = /CriOS|FxiOS|EdgiOS|OPiOS|DuckDuckGo/i.test(ua);
    if (!hasSafariToken && !isFullIOSBrowser) return true;
  }
  return false;
}

export function usePWAInstall() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState<boolean>(() => detectStandalone());
  const [isIOS, setIsIOS] = useState<boolean>(() => detectIOS());
  const [isInAppBrowser, setIsInAppBrowser] = useState<boolean>(() =>
    detectInAppBrowser(detectIOS())
  );

  useEffect(() => {
    const ios = detectIOS();
    setIsIOS(ios);
    setIsInAppBrowser(detectInAppBrowser(ios));
    setIsInstalled(detectStandalone());

    const mqlStandalone = window.matchMedia?.('(display-mode: standalone)');
    const mqlFullscreen = window.matchMedia?.('(display-mode: fullscreen)');
    const updateDisplayMode = () => setIsInstalled(detectStandalone());

    mqlStandalone?.addEventListener?.('change', updateDisplayMode);
    mqlFullscreen?.addEventListener?.('change', updateDisplayMode);

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    const handleAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      mqlStandalone?.removeEventListener?.('change', updateDisplayMode);
      mqlFullscreen?.removeEventListener?.('change', updateDisplayMode);
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const install = async (): Promise<boolean> => {
    if (!deferredPrompt) return false;
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setIsInstalled(true);
      setDeferredPrompt(null);
      return true;
    }
    return false;
  };

  return {
    isInstallable: deferredPrompt !== null,
    isInstalled,
    isIOS,
    isInAppBrowser,
    install,
  };
}
