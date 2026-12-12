import { useEffect, useRef, useState } from 'react';
import { AMBANG_LOMPAT, POTONGAN_DETIK, jumlahPotongan } from '../shared/kajian';

/* Tipe minimal YouTube IFrame Player API (https://developers.google.com/youtube/iframe_api_reference). */
type YTPlayer = {
  getCurrentTime(): number; getDuration(): number; getPlaybackRate(): number; getPlayerState(): number; destroy(): void;
};
type YTNamespace = {
  Player: new (el: HTMLElement, opts: Record<string, unknown>) => YTPlayer;
  PlayerState: { PLAYING: number; ENDED: number };
};
declare global {
  interface Window { YT?: YTNamespace; onYouTubeIframeAPIReady?: () => void }
}

let muatApi: Promise<YTNamespace> | null = null;
/** Muat skrip resmi IFrame Player API sekali saja. */
function apiYouTube(): Promise<YTNamespace> {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  muatApi ||= new Promise<YTNamespace>((resolve, reject) => {
    const lama = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => { lama?.(); if (window.YT) resolve(window.YT); };
    const s = document.createElement('script');
    s.src = 'https://www.youtube.com/iframe_api';
    s.async = true;
    s.onerror = () => { muatApi = null; reject(new Error('gagal memuat')); };
    document.head.appendChild(s);
    setTimeout(() => reject(new Error('lambat')), 10_000);
  });
  return muatApi;
}

function kirim(body: Record<string, unknown>, akhir = false) {
  const data = JSON.stringify(body);
  // Saat halaman ditutup, sendBeacon tetap terkirim; selain itu pakai fetch biasa.
  if (akhir && navigator.sendBeacon?.('/api/kajian/tonton', new Blob([data], { type: 'application/json' }))) return;
  fetch('/api/kajian/tonton', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: data, credentials: 'same-origin', keepalive: akhir })
    .catch(() => undefined);
}

/**
 * Pemutar video kajian yang mencatat progres menonton: detik yang benar-benar diputar,
 * posisi terjauh, dan lompatan maju. Catatan dikirim ke server saat dibuka, tiap 15 detik, dan saat ditutup.
 */
export default function PemutarKajian({ videoId, judul }: { videoId: string; judul: string }) {
  const wadah = useRef<HTMLDivElement>(null);
  const [cadangan, setCadangan] = useState(false);

  useEffect(() => {
    let hidup = true;
    let player: YTPlayer | null = null;
    let detik = new Uint8Array(0);
    let durasi = 0;
    let terakhir: number | null = null;
    let terjauh = 0;
    let lompat = 0;
    let berubah = false;

    kirim({ videoId, buka: true });

    const segmen = () => {
      const n = jumlahPotongan(durasi);
      let s = '';
      for (let i = 0; i < n; i++) {
        const awal = i * POTONGAN_DETIK;
        const akhir = Math.min(durasi, awal + POTONGAN_DETIK);
        let isi = 0;
        for (let d = awal; d < akhir; d++) isi += detik[d] || 0;
        s += isi >= Math.max(1, Math.ceil((akhir - awal) * 0.6)) ? '1' : '0';
      }
      return s;
    };
    const lapor = (akhirSesi = false) => {
      if (!berubah || !(durasi > 0)) return;
      kirim({ videoId, durasi: Math.round(durasi), segmen: segmen(), posisi: Math.round(terjauh), lompat }, akhirSesi);
      lompat = 0;
      berubah = false;
    };
    const cek = () => {
      if (!player || !window.YT) return;
      if (!(durasi > 0)) {
        const d = player.getDuration?.() || 0;
        if (d > 0) { durasi = Math.floor(d); detik = new Uint8Array(durasi + 1); }
      }
      if (player.getPlayerState?.() !== window.YT.PlayerState.PLAYING) return;
      const t = player.getCurrentTime?.() || 0;
      const laju = player.getPlaybackRate?.() || 1;
      if (terakhir != null) {
        const d = t - terakhir;
        if (d > 0 && d <= laju * 1.5 + 1.5) {
          for (let s = Math.floor(terakhir); s <= Math.floor(t) && s < detik.length; s++) detik[s] = 1;
          berubah = true;
        } else if (d > AMBANG_LOMPAT) {
          lompat++;
          berubah = true;
        }
      }
      terakhir = t;
      if (t > terjauh) { terjauh = t; berubah = true; }
    };

    const tiapDetik = setInterval(cek, 1000);
    const tiapLapor = setInterval(() => lapor(), 15_000);
    const saatTutup = () => { cek(); lapor(true); };
    window.addEventListener('pagehide', saatTutup);
    const saatSembunyi = () => document.visibilityState === 'hidden' && saatTutup();
    document.addEventListener('visibilitychange', saatSembunyi);

    apiYouTube().then((YT) => {
      if (!hidup || !wadah.current) return;
      const el = document.createElement('div');
      wadah.current.replaceChildren(el);
      player = new YT.Player(el, {
        videoId,
        host: 'https://www.youtube-nocookie.com',
        width: '100%', height: '100%',
        playerVars: { rel: 0, modestbranding: 1, playsinline: 1, autoplay: 1 },
        events: {
          onStateChange: (e: { data: number }) => {
            cek();
            // Saat mulai diputar lagi setelah jeda, lompatan dibandingkan dengan posisi terakhir yang tercatat.
            if (e.data === YT.PlayerState.ENDED) lapor();
          },
        },
      });
    }).catch(() => { if (hidup) setCadangan(true); });

    return () => {
      hidup = false;
      clearInterval(tiapDetik);
      clearInterval(tiapLapor);
      window.removeEventListener('pagehide', saatTutup);
      document.removeEventListener('visibilitychange', saatSembunyi);
      cek();
      lapor(true);
      try { player?.destroy(); } catch { /* sudah dilepas */ }
    };
  }, [videoId]);

  return (
    <div className="relative -mx-5 -mt-5 mb-3 aspect-video bg-black sm:mx-0 sm:mt-0 sm:overflow-hidden sm:rounded-xl [&_iframe]:absolute [&_iframe]:inset-0 [&_iframe]:h-full [&_iframe]:w-full">
      {cadangan ? (
        <iframe className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${videoId}?rel=0&modestbranding=1&playsinline=1&autoplay=1`}
          title={judul} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
      ) : <div ref={wadah} className="absolute inset-0" title={judul} />}
    </div>
  );
}
