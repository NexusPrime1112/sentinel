import React, { useEffect, useState } from 'react';
import { AlertCircle, Loader2 } from 'lucide-react';

interface PartnerSlotViewerProps {
  slot: string;
  onExitToSentinel: () => void;
}

const RAW_BASE = 'https://raw.githubusercontent.com/NexusPrime1112/cludlnkfrsre/main';

export const PartnerSlotViewer: React.FC<PartnerSlotViewerProps> = ({
  slot,
  onExitToSentinel,
}) => {
  const [primaryUrl, setPrimaryUrl] = useState<string | null>(null);
  const [parentUrls, setParentUrls] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    const loadSlot = async () => {
      setLoading(true);
      setError(null);
      try {
        const cleanSlot = encodeURIComponent(slot.trim());
        const res = await fetch(`${RAW_BASE}/${cleanSlot}/${cleanSlot}?t=${Date.now()}`, {
          cache: 'no-store',
        });
        if (!res.ok) {
          throw new Error(`Partner slot "${slot}" not found.`);
        }
        const urlText = (await res.text()).trim();
        if (!urlText || !/^https?:\/\//i.test(urlText)) {
          throw new Error(`Invalid partner destination URL for slot "${slot}".`);
        }

        const parents: string[] = [];
        const visited = new Set<string>([slot.trim()]);
        let currentMetaSlot = slot.trim();

        for (let depth = 0; depth < 3; depth++) {
          try {
            const metaRes = await fetch(
              `${RAW_BASE}/${encodeURIComponent(currentMetaSlot)}/meta.json?t=${Date.now()}`,
              { cache: 'no-store' },
            );
            if (!metaRes.ok) break;
            const meta = (await metaRes.json()) as { parentSlot?: string };
            const parentId = (meta.parentSlot || '').trim();
            if (!parentId || visited.has(parentId)) break;
            visited.add(parentId);
            const pRes = await fetch(
              `${RAW_BASE}/${encodeURIComponent(parentId)}/${encodeURIComponent(parentId)}?t=${Date.now()}`,
              { cache: 'no-store' },
            );
            if (pRes.ok) {
              const pUrl = (await pRes.text()).trim();
              if (/^https?:\/\//i.test(pUrl)) parents.push(pUrl);
            }
            currentMetaSlot = parentId;
          } catch {
            break;
          }
        }

        if (!cancelled) {
          setPrimaryUrl(urlText);
          setParentUrls(parents);
          setLoading(false);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Could not load partner portal.');
          setLoading(false);
        }
      }
    };

    loadSlot();
    return () => {
      cancelled = true;
    };
  }, [slot]);

  if (loading) {
    return (
      <div className="min-h-screen w-full flex flex-col items-center justify-center bg-slate-50 text-slate-700 gap-3">
        <Loader2 className="w-7 h-7 animate-spin text-emerald-600" />
        <p className="text-xs font-mono text-slate-500">
          Loading Sentinel Partner Portal #{slot}...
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
      {parentUrls.length > 0 && (
        <div
          aria-label="Partner Network Share"
          className="w-full h-[54px] shrink-0 border-t border-slate-200 bg-slate-50 flex items-center overflow-hidden"
        >
          {parentUrls.map((pUrl, idx) => (
            <iframe
              key={`${pUrl}-${idx}`}
              src={pUrl}
              title={`Partner Chain ${idx + 1}`}
              className="h-full flex-1 border-0"
              sandbox="allow-scripts allow-same-origin allow-popups"
            />
          ))}
        </div>
      )}
    </div>
  );
};
