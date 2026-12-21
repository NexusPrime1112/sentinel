import React, { useMemo, useState } from 'react';
import {
  Award,
  Check,
  Copy,
  Crown,
  Flame,
  Gift,
  HeartHandshake,
  Lock,
  Megaphone,
  Plus,
  Sparkles,
  Swords,
  Ticket,
  Trophy,
  X,
} from 'lucide-react';
import { NETWORKATHON_REWARDS } from '../../data/mockNetwork';
import {
  Community,
  CommunityWar,
  GlobalHackathon,
  NetworkathonState,
  UserProfile,
} from '../../types/sentinel';

interface HackathonsViewProps {
  communities: Community[];
  userProfile: UserProfile;
  hackathons: GlobalHackathon[];
  wars: CommunityWar[];
  networkathon: NetworkathonState;
  onUpdateNetworkathon: (next: NetworkathonState) => void;
  onUpdateWars: (next: CommunityWar[]) => void;
  onBoostCommunityPoints: (communityId: string, delta: number) => void;
}

export const HackathonsView: React.FC<HackathonsViewProps> = ({
  communities,
  userProfile,
  hackathons,
  wars,
  networkathon,
  onUpdateNetworkathon,
  onUpdateWars,
  onBoostCommunityPoints,
}) => {
  const [showSupportModal, setShowSupportModal] = useState(false);
  const [showRewardsModal, setShowRewardsModal] = useState(false);
  const [codeInput, setCodeInput] = useState('');
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  // Community Owner War Challenge state
  const [showWarForm, setShowWarForm] = useState(false);
  const [warTitle, setWarTitle] = useState('');
  const [warTheme, setWarTheme] = useState('');
  const [opponentId, setOpponentId] = useState('');

  const myCommunity = useMemo(
    () => communities.find((c) => c.joined),
    [communities],
  );

  const isMyCommunityOwner = useMemo(() => {
    if (!myCommunity) return false;
    const me = myCommunity.members.find(
      (m) => m.handle === userProfile.handle || m.id === 'mem-me',
    );
    return me?.role === 'Owner' || me?.role === 'Admin';
  }, [myCommunity, userProfile.handle]);

  const rankedCommunities = useMemo(
    () =>
      [...communities].sort((a, b) => b.communityPoints - a.communityPoints),
    [communities],
  );

  const eligibleOpponents = useMemo(() => {
    if (!myCommunity) return [];
    return rankedCommunities.filter((c) => c.id !== myCommunity.id);
  }, [myCommunity, rankedCommunities]);

  const today = new Date().toISOString().slice(0, 10);
  const alreadyRedeemedToday = networkathon.lastCodeEnteredDate === today;
  const currentHackathon =
    hackathons.find((h) => h.isCurrent && h.status === 'live') ??
    hackathons[0];

  const handleCopyMyCode = async () => {
    try {
      await navigator.clipboard.writeText(networkathon.myShareCode);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      // Ignore clipboard error
    }
  };

  const handleRedeemCode = (e: React.FormEvent) => {
    e.preventDefault();
    if (alreadyRedeemedToday) {
      setFeedback({
        type: 'error',
        text: 'Daily limit reached: you can only enter 1 support code per day.',
      });
      return;
    }

    const cleaned = codeInput.trim().toUpperCase();
    if (!cleaned || cleaned.length < 4) {
      setFeedback({
        type: 'error',
        text: 'Please enter a valid Networkathon support code.',
      });
      return;
    }

    if (cleaned === networkathon.myShareCode.toUpperCase()) {
      setFeedback({
        type: 'error',
        text: 'You cannot enter your own shareable code. Support another member!',
      });
      return;
    }

    const awarded = networkathon.isRegisteredUser ? 100 : 5;
    onUpdateNetworkathon({
      ...networkathon,
      points: networkathon.points + awarded,
      lastCodeEnteredDate: today,
      redeemedCodes: [
        { code: cleaned, pointsAwarded: awarded, date: today },
        ...networkathon.redeemedCodes,
      ],
    });
    if (myCommunity) {
      onBoostCommunityPoints(myCommunity.id, awarded);
    }
    setCodeInput('');
    setFeedback({
      type: 'success',
      text: `Code ${cleaned} verified! +${awarded} points added to your score & your community's rank points.`,
    });
  };

  const handleToggleAccountType = () => {
    onUpdateNetworkathon({
      ...networkathon,
      isRegisteredUser: !networkathon.isRegisteredUser,
    });
  };

  const handleOwnerStartWar = (e: React.FormEvent) => {
    e.preventDefault();
    if (!myCommunity || !warTitle.trim()) return;
    const targetId = opponentId || eligibleOpponents[0]?.id;
    const opponent = communities.find((c) => c.id === targetId);
    if (!opponent) return;

    const newWar: CommunityWar = {
      id: `war-${Date.now()}`,
      title: warTitle.trim(),
      theme: warTheme.trim() || 'Rank-Matched Community Sprint',
      communityAId: myCommunity.id,
      communityAName: myCommunity.name,
      communityAScore: 0,
      communityBId: opponent.id,
      communityBName: opponent.name,
      communityBScore: 0,
      endsIn: '5d 00h',
      prizePool: 'War Points + Rank Boost',
      status: 'live',
    };
    onUpdateWars([newWar, ...wars]);
    setWarTitle('');
    setWarTheme('');
    setShowWarForm(false);
  };

  return (
    <div className="space-y-6">
      {/* Current Live Hackathon — Networkathon */}
      {currentHackathon && (
        <div className="rounded-xl bg-white border border-slate-200 p-6 shadow-2xs space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-start gap-4">
              <img
                src="./images/hero-networkathon.svg"
                alt="Networkathon 2026"
                className="hidden sm:block w-28 h-14 rounded-xl object-cover border border-slate-200 shrink-0 animate-float-slow"
              />
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-[11px] font-semibold text-emerald-700">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <Flame className="w-3.5 h-3.5" />
                    LIVE NOW
                  </span>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-indigo-50 border border-indigo-200 text-[11px] font-semibold text-indigo-700">
                    Started by Baylight Community
                  </span>
                  <span className="text-xs font-mono text-slate-500">
                    {currentHackathon.dates}
                  </span>
                </div>
                <h2 className="text-lg font-bold text-slate-900">
                  {currentHackathon.title}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 max-w-2xl">
                  {currentHackathon.subtitle}
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <div className="px-4 py-2.5 rounded-xl bg-indigo-50 border border-indigo-200 text-center">
                <div className="text-[11px] font-medium text-indigo-700">
                  Your Networkathon Score
                </div>
                <div className="text-xl font-mono font-bold text-indigo-900">
                  {networkathon.points.toLocaleString()} pts
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowSupportModal((v) => !v)}
                  className="px-4 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer shadow-xs"
                >
                  <HeartHandshake className="w-4 h-4" />
                  <span>Claim Daily Points</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowRewardsModal(true)}
                  className="px-4 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer shadow-xs"
                >
                  <Gift className="w-4 h-4" />
                  <span>Rewards</span>
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3">
              <div>
                <div className="text-[11px] font-medium text-slate-500 uppercase tracking-wider">
                  Your Shareable Networkathon Code
                </div>
                <div className="text-base font-mono font-semibold text-slate-900 mt-0.5">
                  {networkathon.myShareCode}
                </div>
                <div className="text-[11px] text-slate-500 mt-0.5">
                  Every member point also adds to your community’s Rank Points!
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyMyCode}
                className="px-3 py-2 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-xs font-medium text-slate-700 flex items-center gap-1.5 shrink-0 cursor-pointer"
              >
                {copiedCode ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Code</span>
                  </>
                )}
              </button>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between gap-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-800">
                  Daily Support Code Points Rules
                </span>
                <button
                  type="button"
                  onClick={handleToggleAccountType}
                  className="text-[11px] font-mono px-2 py-0.5 rounded bg-white border border-slate-200 text-indigo-600 hover:bg-indigo-50 cursor-pointer"
                >
                  Mode:{' '}
                  {networkathon.isRegisteredUser
                    ? 'Registered (+100)'
                    : 'Unregistered (+5)'}
                </button>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="p-2 rounded-lg bg-white border border-slate-200">
                  <div className="text-slate-500">Unregistered User</div>
                  <div className="font-mono font-semibold text-slate-800">
                    +5 Points / code
                  </div>
                </div>
                <div className="p-2 rounded-lg bg-white border border-indigo-200">
                  <div className="text-indigo-600">Registered User</div>
                  <div className="font-mono font-semibold text-indigo-900">
                    +100 Points / code
                  </div>
                </div>
              </div>
            </div>
          </div>

          {showSupportModal && (
            <form
              onSubmit={handleRedeemCode}
              className="p-4 rounded-xl bg-indigo-50/60 border border-indigo-200 space-y-3"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-900">
                  <Ticket className="w-4 h-4 text-indigo-600" />
                  <span>
                    Claim Daily Points — Enter Member Code (1 code/day ·{' '}
                    {networkathon.isRegisteredUser ? '+100 pts' : '+5 pts'})
                  </span>
                </div>
                <span className="text-[11px] font-mono text-slate-500">
                  {alreadyRedeemedToday ? 'Used today' : '1 remaining today'}
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  value={codeInput}
                  disabled={alreadyRedeemedToday}
                  onChange={(e) => setCodeInput(e.target.value)}
                  placeholder="Enter member code (e.g. NET-SAM-9921)"
                  className="flex-1 px-3 py-2 rounded-lg bg-white border border-slate-300 text-xs font-mono text-slate-900 disabled:opacity-60 focus:outline-none focus:border-indigo-500"
                />
                <button
                  type="submit"
                  disabled={alreadyRedeemedToday}
                  className="px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 disabled:bg-slate-400 text-white text-xs font-semibold cursor-pointer"
                >
                  {alreadyRedeemedToday ? 'Redeemed Today' : 'Submit Code'}
                </button>
              </div>

              {feedback && (
                <div
                  className={`text-xs font-medium ${
                    feedback.type === 'success'
                      ? 'text-emerald-700'
                      : 'text-rose-600'
                  }`}
                >
                  {feedback.text}
                </div>
              )}
            </form>
          )}
        </div>
      )}

      {/* Community Ranks & Secret Annual Rewards */}
      <div className="rounded-xl bg-white border border-slate-200 p-5 shadow-2xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Crown className="w-4 h-4 text-amber-600" />
            <div>
              <h3 className="text-sm font-semibold text-slate-900">
                Community Ranks & Annual Secret Rewards
              </h3>
              <p className="text-xs text-slate-500">
                Hackathons decide community ranks — more member points = higher
                community rank. Top-ranked communities unlock{' '}
                <strong>Annual Secret Rewards</strong> & can{' '}
                <strong>arrange their own Hackathon Events</strong>.
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-[11px] font-semibold text-amber-800">
            <Lock className="w-3 h-3" />
            Yearly Secret Rewards
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {rankedCommunities.map((comm, index) => {
            const rankNum = index + 1;
            const isHighRank = rankNum <= 2;
            return (
              <div
                key={comm.id}
                className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="px-2 py-0.5 rounded bg-slate-900 text-white text-[11px] font-mono font-semibold">
                    Rank #{rankNum}
                  </span>
                  <span className="text-xs font-mono font-bold text-indigo-700">
                    {comm.communityPoints.toLocaleString()} pts
                  </span>
                </div>
                <div className="text-sm font-semibold text-slate-900">
                  {comm.name}
                </div>
                <div className="text-[11px] text-slate-600">
                  {isHighRank
                    ? 'Eligible: Secret Annual Rewards + Can Host Hackathons'
                    : 'Earn more member points to unlock Hackathon Hosting'}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Rewards & Upcoming Hackathons Modal */}
      {showRewardsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white border border-slate-200 p-6 space-y-5 shadow-xl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Rewards Gateway &amp; Upcoming Hackathons
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Your Balance:{' '}
                  <strong className="text-indigo-700 font-mono">
                    {networkathon.points.toLocaleString()} pts
                  </strong>{' '}
                  · More points &amp; followers unlock bigger rewards!
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowRewardsModal(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Upcoming Hackathon Announcements */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-indigo-50/70 border border-indigo-200 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-indigo-950 flex items-center gap-1.5">
                    <Megaphone className="w-4 h-4 text-indigo-600" />
                    <span>Next Hackathon — Earn via Posts</span>
                  </span>
                  <span className="px-2 py-0.5 rounded bg-white border border-indigo-200 text-[10px] font-mono font-semibold text-indigo-700">
                    Jan 5th
                  </span>
                </div>
                <p className="text-xs text-indigo-950/80 leading-relaxed">
                  Announcing on <strong>January 5th</strong> for all communities
                  and members: earn directly via posts!{' '}
                  <strong>Just 100 followers needed</strong> — join now and
                  earn; <strong>more followers = more rewards</strong>!
                </p>
              </div>

              <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-emerald-950 flex items-center gap-1.5">
                    <Trophy className="w-4 h-4 text-emerald-600" />
                    <span>Crypto Build in Public Hackathon</span>
                  </span>
                  <span className="px-2 py-0.5 rounded bg-white border border-emerald-200 text-[10px] font-mono font-semibold text-emerald-700">
                    0 Funds Needed
                  </span>
                </div>
                <p className="text-xs text-emerald-950/80 leading-relaxed">
                  Ever thought of launching your own crypto?{' '}
                  <strong>Join &amp; register now!</strong> You just need an
                  idea — we will support and promote you in every way.{' '}
                  <strong>
                    Best earning opportunity: apply even with 0 funds — we will
                    provide you! (team needed)
                  </strong>
                </p>
              </div>
            </div>

            {/* Networkathon Rewards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {NETWORKATHON_REWARDS.map((rew) => (
                <div
                  key={rew.id}
                  className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5"
                >
                  <div className="flex items-center justify-between text-[10px] font-mono">
                    <span className="px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-600">
                      {rew.category}
                    </span>
                    <span className="font-semibold text-indigo-600">
                      {rew.requirement}
                    </span>
                  </div>
                  <div className="text-sm font-semibold text-slate-900 flex items-center gap-1.5 pt-1">
                    <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                    <span>{rew.title}</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {rew.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Community Wars (Owner-Initiated by Rank + Global Battles) */}
      <div className="rounded-xl bg-white border border-slate-200 p-5 shadow-2xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Swords className="w-4 h-4 text-rose-600" />
            <div>
              <h3 className="text-sm font-semibold text-slate-900">
                Community Wars (Rank-Matched 1v1 Battles)
              </h3>
              <p className="text-xs text-slate-500">
                Community Owners can challenge another community according to
                their rank to fight for War Points & Rank.
              </p>
            </div>
          </div>

          {isMyCommunityOwner && eligibleOpponents.length > 0 && (
            <button
              type="button"
              onClick={() => setShowWarForm((v) => !v)}
              className="px-3.5 py-2 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Challenge Community</span>
            </button>
          )}
        </div>

        {showWarForm && myCommunity && (
          <form
            onSubmit={handleOwnerStartWar}
            className="p-4 rounded-xl bg-rose-50/60 border border-rose-200 grid grid-cols-1 sm:grid-cols-4 gap-3"
          >
            <input
              type="text"
              required
              value={warTitle}
              onChange={(e) => setWarTitle(e.target.value)}
              placeholder="War title (e.g. Rank Clash)"
              className="px-3 py-2 rounded-lg bg-white border border-slate-300 text-xs text-slate-900 focus:outline-none focus:border-rose-500"
            />
            <input
              type="text"
              value={warTheme}
              onChange={(e) => setWarTheme(e.target.value)}
              placeholder="Theme (e.g. Hackathon Sprint)"
              className="px-3 py-2 rounded-lg bg-white border border-slate-300 text-xs text-slate-900 focus:outline-none focus:border-rose-500"
            />
            <select
              value={opponentId || eligibleOpponents[0]?.id}
              onChange={(e) => setOpponentId(e.target.value)}
              className="px-3 py-2 rounded-lg bg-white border border-slate-300 text-xs text-slate-900 focus:outline-none focus:border-rose-500"
            >
              {eligibleOpponents.map((opp) => (
                <option key={opp.id} value={opp.id}>
                  vs {opp.name} ({opp.communityPoints} pts)
                </option>
              ))}
            </select>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold cursor-pointer"
            >
              Start War
            </button>
          </form>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {wars.map((war) => {
            const total = war.communityAScore + war.communityBScore || 1;
            const pctA = Math.round((war.communityAScore / total) * 100);
            return (
              <div
                key={war.id}
                className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2 py-0.5 rounded bg-rose-50 border border-rose-200 text-[10px] font-mono font-semibold text-rose-700 uppercase">
                    {war.status} · {war.endsIn} left
                  </span>
                  <span className="text-[11px] font-mono text-slate-500">
                    {war.prizePool}
                  </span>
                </div>

                <div>
                  <div className="text-sm font-semibold text-slate-900">
                    {war.title}
                  </div>
                  <div className="text-xs text-slate-500">{war.theme}</div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-indigo-700">
                      {war.communityAName} ({war.communityAScore})
                    </span>
                    <span className="text-slate-700">
                      {war.communityBName} ({war.communityBScore})
                    </span>
                  </div>
                  <div className="h-2.5 rounded-full bg-slate-200 overflow-hidden flex">
                    <div
                      className="bg-indigo-600 h-full"
                      style={{ width: `${pctA}%` }}
                    />
                    <div
                      className="bg-emerald-500 h-full"
                      style={{ width: `${100 - pctA}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Global Hackathons Directory */}
      <div className="rounded-xl bg-white border border-slate-200 p-5 shadow-2xs space-y-4">
        <div className="flex items-center gap-2">
          <Trophy className="w-4 h-4 text-amber-500" />
          <h3 className="text-sm font-semibold text-slate-900">
            Global Hackathons
          </h3>
        </div>

        <div className="divide-y divide-slate-100">
          {hackathons.map((h) => (
            <div
              key={h.id}
              className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-slate-900">
                    {h.title}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-mono uppercase ${
                      h.status === 'live'
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : h.status === 'upcoming'
                          ? 'bg-indigo-50 text-indigo-700 border border-indigo-200'
                          : 'bg-slate-100 text-slate-600 border border-slate-200'
                    }`}
                  >
                    {h.status}
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-0.5">{h.subtitle}</p>
              </div>
              <div className="text-left sm:text-right shrink-0">
                <div className="text-xs font-mono text-slate-700 flex items-center sm:justify-end gap-1">
                  <Award className="w-3.5 h-3.5 text-amber-500" />
                  <span>{h.dates}</span>
                </div>
                <div className="text-[11px] text-slate-500 mt-0.5">
                  {h.prizeSummary}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
