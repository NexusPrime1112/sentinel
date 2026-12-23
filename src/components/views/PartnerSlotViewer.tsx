import React, { useEffect, useMemo, useState } from 'react';
import { AlertCircle, Loader2 } from 'lucide-react';

interface PartnerSlotViewerProps {
  slot: string;
  onExitToSentinel: () => void;
}

interface WeightedAdSlot {
  path: string;
  url: string;
  weight: number;
}

const RAW_BASE = 'https://raw.githubusercontent.com/NexusPrime1112/cludlnkfrsre/main';

async function fetchSlotUrl(slotPath: string): Promise<string | null> {
  const clean = slotPath
    .split('/')
    .map((s) => encodeURIComponent(s.trim()))
    .join('/');
  const lastSeg = encodeURIComponent(slotPath.split('/').pop()?.trim() || slotPath);

  const candidates = [
    `${RAW_BASE}/${clean}/url.txt?t=${Date.now()}`,
    `${RAW_BASE}/${clean}/${lastSeg}?t=${Date.now()}`,
    `${RAW_BASE}/${clean}/index.html?t=${Date.now()}`,
  ];

  for (const url of candidates) {
    try {
      const res = await fetch(url, { cache: 'no-store' });
      if (!res.ok) continue;
      const text = (await res.text()).trim();
      if (/^https?:\/\/\S+$/i.test(text)) return text;
      const metaMatch = text.match(
        /<meta[^>]+name=["']sentinel-partner-url["'][^>]+content=["']([^"']+)["']/i,
      );
      if (metaMatch?.[1] && /^https?:\/\//i.test(metaMatch[1])) {
        return metaMatch[1].trim();
      }
    } catch {
      // try next candidate
    }
  }
  return null;
}

function pickWeightedIndex(items: WeightedAdSlot[]): number {
  const total = items.reduce((acc, item) => acc + item.weight, 0);
  if (total <= 0) return 0;
  let r = Math.random() * total;
  for (let i = 0; i < items.length; i++) {
    r -= items[i].weight;
    if (r <= 0) return i;
  }
  return 0;
}

export const PartnerSlotViewer: React.FC<PartnerSlotViewerProps> = ({
  slot,
  onExitToSentinel,
}) => {
  const [primaryUrl, setPrimaryUrl] = useState<string | null>(null);
  const [ancestors, setAncestors] = useState<WeightedAdSlot[]>([]);
  const [activeAncestorIdx, setActiveAncestorIdx] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    const loadSlot = async () => {
      setLoading(true);
      setError(null);
      try {
        const segments = slot
          .split('/')
          .map((s) => s.trim())
          .filter(Boolean);
        if (!segments.length) throw new Error('Invalid partner link.');

        const fullPath = segments.join('/');
        const mainUrl = await fetchSlotUrl(fullPath);
        if (!mainUrl) {
          throw new Error(`Partner portal "${fullPath}" not found.`);
        }

        // Ancestor paths from closest parent up to root, plus Sentinel house slot '0'
        const ancestorPaths: string[] = [];
        for (let i = segments.length - 1; i >= 1; i--) {
          ancestorPaths.push(segments.slice(0, i).join('/'));
        }
        if (fullPath !== '0') ancestorPaths.push('0');

        const resolved = await Promise.all(
          ancestorPaths.map(async (p) => ({ path: p, url: await fetchSlotUrl(p) })),
        );

        const seen = new Set<string>([mainUrl]);
        const weighted: WeightedAdSlot[] = [];
        resolved.forEach((item, idx) => {
          if (!item.url || seen.has(item.url)) return;
          seen.add(item.url);
          weighted.push({
            path: item.path,
            url: item.url,
            weight: Math.pow(0.45, idx),
          });
        });

        if (!cancelled) {
          setPrimaryUrl(mainUrl);
          setAncestors(weighted);
          setActiveAncestorIdx(weighted.length ? pickWeightedIndex(weighted) : 0);
          setLoading(false);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : 'Could not load partner portal.',
          );
          setLoading(false);
        }
      }
    };

    loadSlot();
    return () => {
      cancelled = true;
    };
  }, [slot]);

  useEffect(() => {
    if (ancestors.length <= 1) return;
    const id = setInterval(() => {
      setActiveAncestorIdx(pickWeightedIndex(ancestors));
    }, 30000);
    return () => clearInterval(id);
  }, [ancestors]);

  const activeShare = useMemo(
    () => ancestors[activeAncestorIdx] || ancestors[0] || null,
    [ancestors, activeAncestorIdx],
  );

  if (loading) {
    return (
      <div className="min-h-screen w-full flex flex-col items-center justify-center bg-slate-50 text-slate-700 gap-3">
        <Loader2 className="w-7 h-7 animate-spin text-emerald-600" />
        <p className="text-xs font-mono text-slate-500">
          Loading Sentinel Partner Portal /{slot}...
        </p>
      </div>
    );
  }

  if (error || !primaryUrl) {
    return (
      <div className="min-h-screen w-full flex flex-col items-center justify-center bg-slate-50 p-6 text-center gap-3">
        <AlertCircle className="w-8 h-8 text-amber-600" />
        <h1 className="text-lg font-bold text-slate-900">Partner Link Unavailable</h1>
        <p className="text-xs text-slate-600 max-w-md">{error}</p>
        <button
          type="button"
          onClick={onExitToSentinel}
          className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-semibold cursor-pointer"
        >
          Open Sentinel Main Portal
        </button>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 w-screen h-screen flex flex-col bg-white overflow-hidden">
      <iframe
        src={primaryUrl}
        title={`Sentinel Partner ${slot}`}
        className="w-full flex-1 border-0"
        allow="autoplay; fullscreen; clipboard-read; clipboard-write"
      />
      {activeShare && (
        <div
          aria-label="Sentinel Partner Network Share"
          className="w-full h-[48px] shrink-0 border-t border-slate-200 bg-slate-50 overflow-hidden"
        >
          <iframe
            key={activeShare.url}
            src={activeShare.url}
            title={`Network Share ${activeShare.path}`}
            className="w-full h-full border-0"
            sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
          />
        </div>
      )}
    </div>
  );
};
