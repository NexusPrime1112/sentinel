import React, { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Cloud,
  DollarSign,
  GitBranch,
  Globe,
  Mail,
  Phone,
  Send,
  Sparkles,
  User,
  X,
} from 'lucide-react';

interface CollabPageViewProps {
  resolveApiBase: () => Promise<string>;
}

export const CollabPageView: React.FC<CollabPageViewProps> = ({
  resolveApiBase,
}) => {
  const [showModal, setShowModal] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [socialUrl, setSocialUrl] = useState('');
  const [phone, setPhone] = useState('');
  const [partnerCode, setPartnerCode] = useState(() => {
    if (typeof window === 'undefined') return '';
    return new URLSearchParams(window.location.search).get('ref')?.trim() || '';
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !socialUrl.trim() || !phone.trim()) {
      setError('Please fill in your name, email, social media URL, and mobile number.');
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      const base = await resolveApiBase();
      if (!base) {
        setError('Live backend is currently starting up. Please try again in a moment.');
        setSubmitting(false);
        return;
      }
      const res = await fetch(`${base.replace(/\/$/, '')}/api/collab`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          socialUrl: socialUrl.trim(),
          phone: phone.trim(),
          partnerCode: partnerCode.trim().toUpperCase(),
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data?.error || 'Could not submit collab request. Please retry.');
        setSubmitting(false);
        return;
      }
      setSubmittedId(data.collab?.id || 'CLB-SUBMITTED');
      setName('');
      setEmail('');
      setSocialUrl('');
      setPhone('');
      setPartnerCode('');
    } catch {
      setError('Network error submitting request. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-gradient-to-br from-emerald-50 via-white to-slate-50 border border-emerald-500/30 p-6 lg:p-8 shadow-sm">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-600/15 border border-emerald-600/30 text-[11px] font-mono font-semibold text-emerald-700">
            <Sparkles className="w-3.5 h-3.5" />
            <span>SENTINEL PARTNER COLLAB PROGRAM · SENTINIEL.INFO</span>
          </div>
          <h1 className="text-2xl lg:text-3xl font-bold text-slate-900 tracking-tight">
            Launch Your Own Monetized Sentinel Partner Site
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            Partner with Sentinel and get your own dedicated monetized site link on{' '}
            <span className="font-mono font-semibold text-emerald-700">
              sentiniel.online/&lt;your-id&gt;
            </span>
            . Within 24 hours of approval, we provision your complete partner stack so you
            can share your link, grow your audience, and earn direct ad revenue — plus
            recurring share when creators you bring onboard launch their own links.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                setSubmittedId(null);
                setError(null);
                setShowModal(true);
              }}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold shadow-sm cursor-pointer transition-colors"
            >
              <Sparkles className="w-4 h-4" />
              <span>Collab</span>
            </button>
            <div className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs text-slate-600">
              <Clock className="w-3.5 h-3.5 text-emerald-600" />
              <span>Custom URL &amp; full account kit delivered within 24 hours</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl bg-white border border-slate-200 p-5 space-y-2">
          <div className="w-9 h-9 rounded-xl bg-emerald-600/15 text-emerald-700 flex items-center justify-center">
            <Mail className="w-4 h-4" />
          </div>
          <h3 className="text-sm font-bold text-slate-900">Dedicated Email</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            A fresh partner email created for your deployment, alerts, and account ownership.
          </p>
        </div>

        <div className="rounded-2xl bg-white border border-slate-200 p-5 space-y-2">
          <div className="w-9 h-9 rounded-xl bg-emerald-600/15 text-emerald-700 flex items-center justify-center">
            <GitBranch className="w-4 h-4" />
          </div>
          <h3 className="text-sm font-bold text-slate-900">GitHub Account</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Your own GitHub repository &amp; deployment access linked to your partner page.
          </p>
        </div>

        <div className="rounded-2xl bg-white border border-slate-200 p-5 space-y-2">
          <div className="w-9 h-9 rounded-xl bg-emerald-600/15 text-emerald-700 flex items-center justify-center">
            <Cloud className="w-4 h-4" />
          </div>
          <h3 className="text-sm font-bold text-slate-900">Cloudflare Account</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Edge hosting on Cloudflare Pages wired directly into{' '}
            <span className="font-mono text-slate-800">sentiniel.online</span>.
          </p>
        </div>

        <div className="rounded-2xl bg-white border border-slate-200 p-5 space-y-2">
          <div className="w-9 h-9 rounded-xl bg-emerald-600/15 text-emerald-700 flex items-center justify-center">
            <DollarSign className="w-4 h-4" />
          </div>
          <h3 className="text-sm font-bold text-slate-900">Adsterra Revenue</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Your own Adsterra dashboard where you can view, manage, and withdraw your monetization revenue.
          </p>
        </div>
      </div>

      <div className="rounded-2xl bg-white border border-slate-200 p-6 space-y-3">
        <h2 className="text-base font-bold text-slate-900">How Partner Revenue &amp; Poaching Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-slate-600">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
            <div className="font-bold text-slate-900">1. Apply via Collab</div>
            <p>Submit your Name, Email, Social Media URL, and Number using the Collab button above.</p>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
            <div className="font-bold text-slate-900">2. 24-Hour Provisioning</div>
            <p>We configure your Email, GitHub, Cloudflare &amp; Adsterra accounts and publish your <span className="font-mono">sentiniel.online/&lt;id&gt;</span> link.</p>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
            <div className="font-bold text-slate-900">3. Share &amp; Earn Chain</div>
            <p>Your link loads the full Sentinel experience with your ads. If you onboard another creator, your minimal ad share stays active on their page too.</p>
          </div>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden animate-pop-in">
            <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
              <div>
                <h3 className="text-base font-bold text-slate-900">Apply for Partner Collab</h3>
                <p className="text-[11px] text-slate-500">
                  We will provide your custom URL within 24 hours
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-200/70 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {submittedId ? (
              <div className="p-6 text-center space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-emerald-600/15 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div className="space-y-1.5">
                  <h4 className="text-base font-bold text-slate-900">Collab Request Received!</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Reference ID: <span className="font-mono font-semibold text-emerald-700">{submittedId}</span>
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    We will provide your <span className="font-mono font-semibold">sentiniel.online</span> URL
                    within <strong>24 hours</strong>, along with your new Email, GitHub, Cloudflare, and Adsterra
                    account credentials to view, manage, and withdraw your monetization revenue.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="p-5 space-y-3.5">
                <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-500/30 text-[11px] text-emerald-900 leading-relaxed">
                  Within <strong>24 hours</strong>, we will provide your custom URL plus a new{' '}
                  <strong>Email, GitHub, Cloudflare &amp; Adsterra account</strong> where you can
                  see, manage, and withdraw your monetization revenue.
                </div>

                <label className="block space-y-1">
                  <span className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Full Name *</span>
                  </span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-emerald-500"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Email Address *</span>
                  </span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-emerald-500"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Social Media Profile URL *</span>
                  </span>
                  <input
                    type="url"
                    required
                    value={socialUrl}
                    onChange={(e) => setSocialUrl(e.target.value)}
                    placeholder="https://instagram.com/yourhandle or https://x.com/..."
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-emerald-500"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Mobile Number *</span>
                  </span>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-emerald-500"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Partner Code (Optional)</span>
                  </span>
                  <input
                    type="text"
                    value={partnerCode}
                    onChange={(e) => setPartnerCode(e.target.value.toUpperCase())}
                    placeholder="e.g. PRT-1 (if referred by a partner)"
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm font-mono text-slate-900 focus:outline-none focus:border-emerald-500"
                  />
                </label>

                {error && (
                  <div className="p-2.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-60 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>{submitting ? 'Submitting...' : 'Submit Collab Request'}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
