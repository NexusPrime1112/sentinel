import React, { useState } from 'react';
import { Check, Cloud, GitBranch, RotateCcw } from 'lucide-react';
import { BackendConfig } from '../../types/sentinel';
import { DEFAULT_BACKEND_CONFIG } from '../../data/mockNetwork';

interface SettingsViewProps {
  config: BackendConfig;
  onSaveConfig: (next: BackendConfig) => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  config,
  onSaveConfig,
}) => {
  const [form, setForm] = useState<BackendConfig>(config);
  const [saved, setSaved] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveConfig(form);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleReset = () => {
    setForm(DEFAULT_BACKEND_CONFIG);
    onSaveConfig(DEFAULT_BACKEND_CONFIG);
  };

  return (
    <div className="max-w-3xl space-y-6">
      <form
        onSubmit={handleSubmit}
        className="rounded-xl bg-white border border-slate-200 p-6 space-y-5 shadow-2xs"
      >
        <div className="flex items-center justify-between border-b border-slate-200 pb-4">
          <div className="flex items-center gap-2.5">
            <GitBranch className="w-4 h-4 text-indigo-600" />
            <div>
              <h2 className="text-sm font-semibold text-slate-900">
                GitHub Cluster & Cloudflare Edge IDs
              </h2>
              <p className="text-xs text-slate-500">
                Configure your Sentinel backend repository & slot identifiers.
                Saved locally in browser storage.
              </p>
            </div>
          </div>
          <Cloud className="w-5 h-5 text-slate-400" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1.5">
              GitHub Owner / Org
            </label>
            <input
              type="text"
              value={form.githubOwner}
              onChange={(e) =>
                setForm({ ...form, githubOwner: e.target.value })
              }
              className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs font-mono text-slate-900 focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1.5">
              GitHub Backend Repository
            </label>
            <input
              type="text"
              value={form.githubRepo}
              onChange={(e) => setForm({ ...form, githubRepo: e.target.value })}
              className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs font-mono text-slate-900 focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1.5">
              Cluster Slot ID
            </label>
            <input
              type="text"
              value={form.clusterSlotId}
              onChange={(e) =>
                setForm({ ...form, clusterSlotId: e.target.value })
              }
              className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs font-mono text-slate-900 focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1.5">
              Shared Status Repo
            </label>
            <input
              type="text"
              value={form.sharedStatusRepo}
              onChange={(e) =>
                setForm({ ...form, sharedStatusRepo: e.target.value })
              }
              className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs font-mono text-slate-900 focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1.5">
            Cloudflare Frontend / Edge Endpoint
          </label>
          <input
            type="url"
            value={form.cloudflareEndpoint}
            onChange={(e) =>
              setForm({ ...form, cloudflareEndpoint: e.target.value })
            }
            className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs font-mono text-slate-900 focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div className="flex items-center justify-between pt-2">
          <button
            type="button"
            onClick={handleReset}
            className="px-3 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 border border-slate-200 text-xs font-medium text-slate-700 flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Defaults</span>
          </button>

          <button
            type="submit"
            className="px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
          >
            {saved ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Saved</span>
              </>
            ) : (
              <span>Save Configuration</span>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};
