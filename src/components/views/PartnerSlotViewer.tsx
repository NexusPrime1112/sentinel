import React, { useEffect, useMemo, useState } from 'react';

interface PartnerSlotViewerProps {
  slot: string;
  onExitToSentinel?: () => void;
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

export const PartnerSlotViewer: React.FC<PartnerSlotViewerProps> = ({ slot }) => {
  const [slots, setSlots] = useState<WeightedAdSlot[]>([]);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    let cancelled = false;
    const loadChain = async () => {
      const segments = slot
        .split('/')
        .map((s) => s.trim())
        .filter(Boolean);
      if (!segments.length) return;

      // Ordered from deepest (final partner = highest share) up to root, then Sentinel house slot '0'
      const orderedPaths: string[] = [];
      for (let i = segments.length; i >= 1; i--) {
        orderedPaths.push(segments.slice(0, i).join('/'));
      }
      if (orderedPaths[0] !== '0') orderedPaths.push('0');

      const resolved = await Promise.all(
        orderedPaths.map(async (p) => ({ path: p, url: await fetchSlotUrl(p) })),
      );

      const seen = new Set<string>();
      const valid: WeightedAdSlot[] = [];
      resolved.forEach((item, idx) => {
        if (!item.url || seen.has(item.url)) return;
        seen.add(item.url);
        // Decreasing weight: final partner gets 1.0, parent 0.45, grandparent 0.20, etc.
        const weight = Math.pow(0.45, idx);
        valid.push({ path: item.path, url: item.url, weight });
      });

      if (!cancelled && valid.length > 0) {
        setSlots(valid);
        setActiveIdx(pickWeightedIndex(valid));
      }
    };

    loadChain();
    return () => {
      cancelled = true;
    };
  }, [slot]);

  // Rotate weighted impression every 30s so final partner gets most, ancestors less
  useEffect(() => {
    if (slots.length <= 1) return;
    const id = setInterval(() => {
      setActiveIdx(pickWeightedIndex(slots));
    }, 30000);
    return () => clearInterval(id);
  }, [slots]);

  const activeSlot = useMemo(() => slots[activeIdx] || slots[0], [slots, activeIdx]);

  if (!activeSlot) return null;

  return (
    <div
      aria-label="Partner Network Ad Bar"
      className="fixed bottom-14 lg:bottom-0 left-0 right-0 z-40 h-[56px] bg-white/95 border-t border-slate-200 shadow-lg flex items-center justify-center overflow-hidden"
    >
      <iframe
        key={activeSlot.url}
        src={activeSlot.url}
        title={`Partner Ad ${activeSlot.path}`}
        className="w-full h-full border-0"
        sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
      />
    </div>
  );
};
