import React, { useRef, useState } from 'react';
import { Gamepad2, Maximize2, Play, X } from 'lucide-react';
import { StreamTarget } from '../../types/sentinel';

interface StreamingPortalViewProps {
  category: 'movie' | 'game';
  targets: StreamTarget[];
  onUpdateTargetUrl: (id: string, nextUrl: string) => void;
}

interface GameCatalogItem {
  id: string;
  title: string;
  badge: string;
  badgeStyle: string;
  image: string;
  url: string;
  comingSoon?: boolean;
  hasLauncher?: boolean;
}

const GTA5_VERSIONS = [
  {
    id: 'v4',
    title: 'GTA V — Version 4 (Multiplayer)',
    badge: 'LIVE NOW',
    badgeStyle: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    description: 'GTA Online in your browser! Public Multiplayer.',
    url: 'https://v4.fiveplay.lol/',
  },
  {
    id: 'v2',
    title: 'GTA V — Version 2',
    badge: 'RECOMMENDED',
    badgeStyle: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    description:
      'Next-gen WebGPU graphics, faster CDN streaming, Story & Sandbox saves, portable save export.',
    url: 'https://v2.fiveplay.lol/launcher.html',
  },
  {
    id: 'v1',
    title: 'GTA V — Classic Version 1',
    badge: 'WEBGL',
    badgeStyle: 'bg-slate-100 text-slate-700 border-slate-200',
    description:
      'Standard WebGL build for older laptops, Intel HD Graphics, or lower-spec devices.',
    url: 'https://fiveplay.lol/v1.html',
  },
];

const GAME_CATALOG: GameCatalogItem[] = [
  {
    id: 'gta-5',
    title: 'Grand Theft Auto V',
    badge: 'MOST POPULAR',
    badgeStyle: 'bg-amber-50 text-amber-700 border-amber-200',
    image: './games/gta5.jpg',
    url: '',
    hasLauncher: true,
  },
  {
    id: 'gta-4',
    title: 'Grand Theft Auto IV',
    badge: 'WEBGPU',
    badgeStyle: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    image: './games/gta4.jpg',
    url: 'https://gta4.fiveplay.lol/',
  },
  {
    id: 'gta-3',
    title: 'Grand Theft Auto III',
    badge: 'CLASSIC',
    badgeStyle: 'bg-slate-100 text-slate-700 border-slate-200',
    image: './games/gta3.png',
    url: 'https://gta3.fiveplay.lol/',
  },
  {
    id: 'gta-sa',
    title: 'GTA: San Andreas',
    badge: 'NEW* PS2 WEB',
    badgeStyle: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    image: './games/gtasa.jpg',
    url: 'https://gtasa.fiveplay.lol/',
  },
  {
    id: 'gta-vc',
    title: 'GTA: Vice City',
    badge: 'CLASSIC!',
    badgeStyle: 'bg-rose-50 text-rose-700 border-rose-200',
    image: './games/gtavc.png',
    url: 'https://vc.fiveplay.lol/',
  },
  {
    id: 'gta-6',
    title: 'Grand Theft Auto VI',
    badge: 'COMING SOON',
    badgeStyle: 'bg-slate-100 text-slate-600 border-slate-200',
    image: './games/gta6.jpg',
    url: '',
    comingSoon: true,
  },
  {
    id: 'nfs-u2',
    title: 'Need for Speed 2',
    badge: 'PLAYABLE',
    badgeStyle: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    image: './games/gta6.jpg',
    url: 'https://nfsu2.xyz/',
  },
  {
    id: 'nfs-mw',
    title: 'Need for Speed: Most Wanted',
    badge: 'PLAYABLE',
    badgeStyle: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    image: './games/nfsmw.jpg',
    url: 'https://nfsrevived.com/mw/',
  },
];

export const StreamingPortalView: React.FC<StreamingPortalViewProps> = ({
  category,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [showGta5Launcher, setShowGta5Launcher] = useState(false);
  const [showV2LocalPort, setShowV2LocalPort] = useState(false);
  const [v2Appearance, setV2Appearance] = useState<'Standard' | 'Compact'>(
    'Standard',
  );
  const [v2Language, setV2Language] = useState('English');
  const [showV2Troubleshoot, setShowV2Troubleshoot] = useState(false);
  const [deviceCheckResult, setDeviceCheckResult] = useState<string | null>(
    null,
  );

  const handleToggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await (
          containerRef.current ?? document.documentElement
        ).requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore fullscreen API rejections
    }
  };

  const handleCheckDevice = () => {
    const hasWebGpu = typeof navigator !== 'undefined' && 'gpu' in navigator;
    const canvas = document.createElement('canvas');
    const hasWebGl2 = Boolean(canvas.getContext('webgl2'));
    setDeviceCheckResult(
      `WebGPU: ${hasWebGpu ? 'Supported' : 'Not detected'} · WebGL2: ${
        hasWebGl2 ? 'Supported' : 'Not detected'
      } · Chromium recommended`,
    );
  };

  if (category === 'movie') {
    return (
      <div ref={containerRef} className="max-w-2xl mx-auto py-8">
        <div className="rounded-2xl bg-white border border-slate-200 p-8 text-center space-y-5 shadow-sm">
          <img
            src="./images/hero-movies.svg"
            alt="Movie Stream Coming Soon"
            className="w-full max-w-sm mx-auto rounded-xl border border-slate-200 shadow-2xs animate-float-slow"
          />
          <div>
            <span className="inline-flex px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-xs font-mono font-semibold text-amber-700">
              COMING SOON
            </span>
            <h2 className="text-xl font-bold text-slate-900 mt-3">
              Movie Stream
            </h2>
            <p className="text-sm text-slate-500 max-w-md mx-auto mt-1 leading-relaxed">
              Movie streaming is coming soon to Sentinel. Stay tuned!
            </p>
          </div>
        </div>
      </div>
    );
  }

  const handlePlayGame = (game: GameCatalogItem) => {
    if (game.comingSoon) return;
    if (game.hasLauncher) {
      setShowGta5Launcher(true);
      return;
    }
    if (game.url) {
      window.open(game.url, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div ref={containerRef} className="space-y-6">
      <div className="rounded-xl bg-white border border-slate-200 p-6 shadow-2xs flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-lg bg-indigo-50 border border-indigo-200 flex items-center justify-center shrink-0">
            <Gamepad2 className="w-5 h-5 text-indigo-600" />
          </div>
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Sentinel Game Stream
            </h2>
            <p className="text-xs text-slate-500 mt-1 max-w-2xl leading-relaxed">
              Select any game below to launch with full WebGPU,
              SharedArrayBuffer, and asset loading support.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleToggleFullscreen}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 border border-slate-200 text-xs font-medium text-slate-800 cursor-pointer"
        >
          <Maximize2 className="w-3.5 h-3.5" />
          <span>Fullscreen Mode</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {GAME_CATALOG.map((game) => (
          <div
            key={game.id}
            className="group rounded-xl bg-white border border-slate-200 overflow-hidden flex flex-col justify-between hover:border-indigo-300 hover:-translate-y-0.5 hover:shadow-md transition-all duration-200 shadow-2xs"
          >
            <div>
              <div className="aspect-video w-full bg-slate-900 overflow-hidden">
                <img
                  src={game.image}
                  alt={game.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              <div className="p-4 space-y-2">
                <span
                  className={`inline-flex px-2 py-0.5 rounded border text-[10px] font-mono font-semibold ${game.badgeStyle}`}
                >
                  {game.badge}
                </span>
                <h3 className="text-sm font-semibold text-slate-900">
                  {game.title}
                </h3>
              </div>
            </div>

            <div className="px-4 pb-4">
              <button
                type="button"
                disabled={game.comingSoon}
                onClick={() => handlePlayGame(game)}
                className={`w-full py-2.5 px-4 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-colors ${
                  game.comingSoon
                    ? 'bg-slate-100 text-slate-500 border border-slate-200 cursor-not-allowed'
                    : 'bg-slate-900 hover:bg-slate-800 text-white cursor-pointer'
                }`}
              >
                {!game.comingSoon && <Play className="w-3.5 h-3.5 fill-current" />}
                <span>{game.comingSoon ? 'Coming Soon' : 'Play Now'}</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* GTA V Version Launcher Modal */}
      {showGta5Launcher && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-2xl bg-white border border-slate-200 p-6 space-y-4 shadow-xl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Choose GTA V Version
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Select which FivePlay GTA V build fits your device best:
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowGta5Launcher(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
                aria-label="Close launcher"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3">
              {GTA5_VERSIONS.map((v) =>
                v.id === 'v2' ? (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => {
                      setShowGta5Launcher(false);
                      setShowV2LocalPort(true);
                    }}
                    className="w-full text-left block p-4 rounded-xl bg-slate-50 hover:bg-indigo-50/60 border border-slate-200 hover:border-indigo-300 transition-colors space-y-1.5 cursor-pointer"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-slate-900">
                        {v.title}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded border text-[10px] font-mono font-semibold shrink-0 ${v.badgeStyle}`}
                      >
                        {v.badge}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {v.description}
                    </p>
                  </button>
                ) : (
                  <a
                    key={v.id}
                    href={v.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setShowGta5Launcher(false)}
                    className="block p-4 rounded-xl bg-slate-50 hover:bg-indigo-50/60 border border-slate-200 hover:border-indigo-300 transition-colors space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-slate-900">
                        {v.title}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded border text-[10px] font-mono font-semibold shrink-0 ${v.badgeStyle}`}
                      >
                        {v.badge}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {v.description}
                    </p>
                  </a>
                ),
              )}
            </div>
          </div>
        </div>
      )}

      {/* GTA V Version 2 — LOCAL WEB PORT Step */}
      {showV2LocalPort && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-2xl bg-white border border-slate-200 p-6 space-y-4 shadow-xl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-[11px] font-mono font-semibold uppercase tracking-wider text-indigo-600">
                  LOCAL WEB PORT
                </div>
                <h3 className="text-lg font-bold text-slate-900 mt-0.5">
                  Launch GTA V.
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowV2LocalPort(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
                aria-label="Close Local Web Port"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
              <div className="text-[11px] font-mono font-semibold uppercase tracking-wider text-slate-500">
                QUICK START
              </div>
              <div className="text-sm font-semibold text-slate-900">
                How do you want to play?
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Use an up-to-date Chromium browser, such as Chrome, Edge, Brave,
                Opera or Vivaldi.
              </p>
              <p className="text-xs text-slate-500 leading-relaxed">
                If the game will not start, open Check this device or
                Troubleshooting below.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-3">
              <div>
                <div className="text-sm font-semibold text-slate-900">
                  Single-player
                </div>
                <div className="text-xs text-slate-500">
                  Play alone with separate Story and Sandbox saves.
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {['Start', 'Sandbox', 'Map (GTA 5)'].map((label, idx) => (
                  <a
                    key={label}
                    href="https://v2.fiveplay.lol/launcher.html"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`py-2 px-3 rounded-lg text-xs font-semibold text-center ${
                      idx === 0
                        ? 'bg-slate-900 hover:bg-slate-800 text-white'
                        : 'bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-800'
                    }`}
                  >
                    {label}
                  </a>
                ))}
              </div>

              <p className="text-[11px] text-slate-500">
                Keep this tab open while the game loads. Open Troubleshooting if
                loading stops.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2.5 text-xs">
              <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                <div className="text-[11px] text-slate-500 mb-1">
                  UI appearance
                </div>
                <select
                  value={v2Appearance}
                  onChange={(e) =>
                    setV2Appearance(e.target.value as 'Standard' | 'Compact')
                  }
                  className="w-full px-2 py-1 rounded bg-white border border-slate-300 text-xs text-slate-900"
                >
                  <option value="Standard">Standard</option>
                  <option value="Compact">Compact</option>
                </select>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                <div className="text-[11px] text-slate-500 mb-1">Language</div>
                <select
                  value={v2Language}
                  onChange={(e) => setV2Language(e.target.value)}
                  className="w-full px-2 py-1 rounded bg-white border border-slate-300 text-xs text-slate-900"
                >
                  <option value="English">English</option>
                  <option value="Spanish">Spanish</option>
                  <option value="French">French</option>
                  <option value="Hindi">Hindi</option>
                </select>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCheckDevice}
                className="flex-1 text-left px-3 py-2 rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200 text-xs font-medium text-slate-700 cursor-pointer"
              >
                Check this device
              </button>
              <button
                type="button"
                onClick={() => setShowV2Troubleshoot((v) => !v)}
                className="flex-1 text-left px-3 py-2 rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200 text-xs font-medium text-slate-700 cursor-pointer"
              >
                More options, saves &amp; troubleshooting
              </button>
            </div>

            {deviceCheckResult && (
              <div className="p-3 rounded-lg bg-indigo-50 border border-indigo-200 text-xs font-mono text-indigo-900">
                {deviceCheckResult}
              </div>
            )}

            {showV2Troubleshoot && (
              <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900 space-y-1">
                <div>• Ensure WebGPU / hardware acceleration is enabled.</div>
                <div>• Disable aggressive ad-blockers if CDN assets stall.</div>
              </div>
            )}

            <a
              href="https://v2.fiveplay.lol/launcher.html"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
            >
              <span>Play →</span>
            </a>
          </div>
        </div>
      )}
    </div>
  );
};
