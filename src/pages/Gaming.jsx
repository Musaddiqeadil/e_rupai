import { useState } from "react";
import {
  Gamepad2,
  Play,
  BarChart3,
  Gift,
  ChevronRight,
  Users,
  Share2,
  Trophy,
  Star,
  Flame,
  Check,
  CircleCheckBig,
  Loader2,
  Lock,
  Sparkles,
} from "lucide-react";
import {
  gameCategories,
  dailyRewards,
  leaderboardTabs,
  tournaments,
  tournamentRewards,
  rewardsEarnable,
  achievements,
  referralRewards,
  profileStats,
  advancedFeatures,
} from "../data/gamingData";

const Gaming = () => {
  const [activeLeaderboard, setActiveLeaderboard] = useState(0);
  const [collectedDays, setCollectedDays] = useState([]);
  const [playingGame, setPlayingGame] = useState(null);
  const [readyGame, setReadyGame] = useState(null);
  const [showInviteSuccess, setShowInviteSuccess] = useState(false);

  const collectDay = (day) => {
    if (collectedDays.includes(day)) return;
    if (day !== collectedDays.length + 1) return;
    setCollectedDays((prev) => [...prev, day]);
  };

  const handlePlay = (gameName) => {
    if (playingGame || readyGame) return;
    setPlayingGame(gameName);
    setTimeout(() => {
      setPlayingGame(null);
      setReadyGame(gameName);
      setTimeout(() => setReadyGame(null), 800);
    }, 1500);
  };

  const handleInvite = () => {
    setShowInviteSuccess(true);
    setTimeout(() => setShowInviteSuccess(false), 2000);
  };

  return (
    <div className="p-4 md:p-6 space-y-6">
      <div className="relative bg-linear-to-br from-red-600 to-red-500 rounded-2xl p-6 md:p-8 overflow-hidden">
        <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-10 w-24 h-24 bg-white/5 rounded-full translate-y-1/3" />
        <div className="absolute top-1/2 right-16 w-14 h-14 bg-white/5 rounded-full hidden md:block" />
        <div className="relative flex items-start gap-4">
          <div className="w-14 h-14 bg-white/15 rounded-2xl flex items-center justify-center backdrop-blur-sm shrink-0 animate-bounce">
            <Gamepad2 size={28} className="text-white" />
          </div>
          <div className="flex-1">
            <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight mb-1">
              Play. Earn. Win.
            </h2>
            <p className="text-red-100 text-sm mb-5">
              Turn your skills into rewards with E-Rupai Gaming
            </p>
            <div className="flex flex-wrap gap-3">
              <button className="flex items-center gap-2 bg-white text-red-600 px-5 py-2.5 rounded-xl text-sm font-bold shadow-lg shadow-red-900/20 hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-200">
                <Play size={16} fill="currentColor" />
                Play Now
              </button>
              <button className="flex items-center gap-2 bg-white/15 text-white px-5 py-2.5 rounded-xl text-sm font-semibold border border-white/25 backdrop-blur-sm hover:bg-white/25 hover:scale-105 active:scale-95 transition-all duration-200">
                <BarChart3 size={16} />
                Leaderboard
              </button>
              <button className="flex items-center gap-2 bg-white/15 text-white px-5 py-2.5 rounded-xl text-sm font-semibold border border-white/25 backdrop-blur-sm hover:bg-white/25 hover:scale-105 active:scale-95 transition-all duration-200">
                <Gift size={16} />
                My Rewards
              </button>
            </div>
          </div>
        </div>
      </div>

      {gameCategories.map((category) => {
        const isDaily = category.title === "Daily Rewards";
        return (
          <div
            key={category.title}
            className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm"
          >
            <div className="bg-linear-to-r from-red-600 to-red-500 px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Gamepad2 size={16} className="text-white" />
                <span className="text-white font-bold text-sm">
                  {category.title}
                </span>
              </div>
              <span className="text-xs font-bold text-white bg-white/20 px-2.5 py-0.5 rounded-full backdrop-blur-sm">
                {category.items.length} {isDaily ? "Rewards" : "Games"}
              </span>
            </div>
            <div className="p-4">
              <div className="flex flex-wrap justify-center gap-3">
                {category.items.map((game) => {
                  const isPlaying = playingGame === game.name;
                  const isReady = readyGame === game.name;
                  return (
                    <div
                      key={game.name}
                      className={`w-[calc(50%-6px)] sm:w-[calc(33.333%-8px)] md:w-[calc(20%-10px)] flex flex-col items-center p-4 rounded-2xl border-2 transition-all duration-300 ${
                        isPlaying
                          ? "border-red-400 bg-red-50 scale-[0.97]"
                          : isReady
                            ? "border-green-400 bg-green-50 scale-[1.03]"
                            : "border-gray-200 bg-white hover:border-red-200 hover:shadow-xl hover:shadow-red-600/5 hover:-translate-y-1.5"
                      }`}
                    >
                      <div
                        className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-2.5 transition-all duration-300 ${
                          isPlaying
                            ? "bg-red-100 animate-pulse"
                            : isReady
                              ? "bg-green-100"
                              : "bg-red-50"
                        }`}
                      >
                        {isReady ? (
                          <Check size={28} className="text-green-600" strokeWidth={3} />
                        ) : (
                          <game.icon size={28} className="text-red-600" />
                        )}
                      </div>
                      <span className="text-sm font-bold text-gray-900 text-center leading-tight mb-3">
                        {game.name}
                      </span>
                      <button
                        onClick={() => handlePlay(game.name)}
                        disabled={isPlaying || isReady}
                        className={`w-full flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-bold transition-all duration-200 ${
                          isPlaying
                            ? "bg-red-100 text-red-600 cursor-wait"
                            : isReady
                              ? "bg-green-500 text-white"
                              : "bg-red-600 text-white shadow-sm shadow-red-600/25 hover:bg-red-700 active:scale-95"
                        }`}
                      >
                        {isPlaying ? (
                          <>
                            <Loader2 size={13} className="animate-spin" />
                            {isDaily ? "Collecting" : "Loading"}
                          </>
                        ) : isReady ? (
                          <>
                            <Check size={13} />
                            {isDaily ? "Collected!" : "Ready!"}
                          </>
                        ) : (
                          <>
                            {isDaily ? (
                              <Gift size={12} />
                            ) : (
                              <Play size={12} fill="currentColor" />
                            )}
                            {isDaily ? "Collect Now" : "Play"}
                          </>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        );
      })}

      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
        <div className="bg-linear-to-r from-red-600 to-red-500 px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Flame size={18} className="text-white" />
            <span className="text-white font-bold text-sm">
              Daily Login Rewards
            </span>
          </div>
          <span className="text-xs font-bold text-white bg-white/20 px-3 py-1 rounded-full backdrop-blur-sm">
            {collectedDays.length}/7 Claimed
          </span>
        </div>
        <div className="p-4">
          <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden mb-5">
            <div
              className="h-full bg-linear-to-r from-red-500 to-red-600 rounded-full transition-all duration-700 ease-out"
              style={{ width: `${(collectedDays.length / 7) * 100}%` }}
            />
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-7 gap-3">
            {dailyRewards.map((item) => {
              const isCollected = collectedDays.includes(item.day);
              const isNext = item.day === collectedDays.length + 1;
              return (
                <div
                  key={item.day}
                  onClick={() => collectDay(item.day)}
                  className={`relative flex flex-col items-center p-3 rounded-2xl border-2 transition-all duration-300 select-none ${
                    isCollected
                      ? "border-gray-300 bg-gray-100 opacity-60"
                      : isNext
                        ? "border-red-400 bg-red-50 cursor-pointer hover:scale-105 hover:shadow-lg"
                        : "border-gray-200 bg-gray-50 opacity-40"
                  }`}
                >
                  <span
                    className={`text-[10px] font-bold uppercase tracking-wider mb-1 ${
                      isCollected
                        ? "text-gray-500"
                        : isNext
                          ? "text-red-600"
                          : "text-gray-400"
                    }`}
                  >
                    Day {item.day}
                  </span>
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center mb-1.5 transition-all duration-300 ${
                      isCollected
                        ? "bg-gray-300"
                        : isNext
                          ? "bg-red-600 shadow-lg shadow-red-600/30"
                          : "bg-gray-200"
                    }`}
                  >
                    {isCollected ? (
                      <item.icon size={22} className="text-gray-500" />
                    ) : isNext ? (
                      <item.icon size={22} className="text-white" />
                    ) : (
                      <Lock size={16} className="text-gray-400" />
                    )}
                  </div>
                  <span
                    className={`text-[11px] font-bold text-center leading-tight ${
                      isCollected
                        ? "text-gray-500"
                        : isNext
                          ? "text-red-600"
                          : "text-gray-400"
                    }`}
                  >
                    {isCollected ? "Collected" : item.reward}
                  </span>
                </div>
              );
            })}
          </div>
          {collectedDays.length === 7 && (
            <div className="mt-4 flex items-center gap-2 bg-green-50 border border-green-200 rounded-xl px-4 py-3">
              <Sparkles size={18} className="text-green-600" />
              <span className="text-sm font-bold text-green-700">
                All rewards collected this week!
              </span>
            </div>
          )}
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
        <div className="bg-linear-to-r from-red-600 to-red-500 px-4 py-3 flex items-center gap-2">
          <Trophy size={16} className="text-white" />
          <span className="text-white font-bold text-sm">Leaderboard</span>
        </div>
        <div className="flex border-b border-gray-200">
          {leaderboardTabs.map((tab, idx) => (
            <button
              key={tab.title}
              onClick={() => setActiveLeaderboard(idx)}
              className={`flex-1 flex items-center justify-center gap-2 py-3.5 text-sm font-semibold transition-all duration-200 relative ${
                activeLeaderboard === idx
                  ? "text-red-600 bg-red-50/50"
                  : "text-gray-500 hover:text-gray-900 hover:bg-gray-50"
              }`}
            >
              <tab.icon size={16} />
              <span className="hidden sm:inline">{tab.title}</span>
              {activeLeaderboard === idx && (
                <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-red-600 rounded-full" />
              )}
            </button>
          ))}
        </div>
        <div className="p-4 space-y-2">
          {leaderboardTabs[activeLeaderboard].items.map((item, idx) => (
            <div
              key={idx}
              className={`flex items-center gap-3 py-3 px-4 rounded-xl transition-colors duration-200 ${
                idx === 0
                  ? "bg-red-50 border border-red-200"
                  : "bg-gray-50 hover:bg-red-50/50"
              }`}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-extrabold shrink-0 ${
                  idx === 0
                    ? "bg-red-600 text-white shadow-md shadow-red-600/25"
                    : idx === 1
                      ? "bg-red-100 text-red-600"
                      : "bg-gray-200 text-gray-500"
                }`}
              >
                {idx + 1}
              </div>
              <span
                className={`text-sm font-semibold ${idx === 0 ? "text-red-600" : "text-gray-900"}`}
              >
                {item}
              </span>
              {idx === 0 && (
                <Trophy size={16} className="text-red-500 ml-auto" />
              )}
            </div>
          ))}
        </div>
      </div>

      <div>
        <div className="flex items-center gap-2 mb-4">
          <Sparkles size={18} className="text-red-600" />
          <h3 className="text-lg font-bold text-gray-900">
            Tournaments & Events
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {tournaments.map((t) => (
            <div
              key={t.name}
              className="bg-white rounded-2xl border-2 border-gray-200 overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 flex flex-col"
            >
              <div className="p-4 flex-1 flex flex-col">
                <div className="flex items-center gap-3 mb-1">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-red-50">
                    <t.icon size={22} className="text-red-600" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-gray-900">
                      {t.name}
                    </h4>
                    <span
                      className={`text-[11px] font-semibold ${
                        t.status === "Live"
                          ? "text-red-600"
                          : t.status === "Upcoming"
                            ? "text-red-500"
                            : "text-gray-500"
                      }`}
                    >
                      {t.status === "Live" && "● "}
                      {t.status}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => handlePlay(t.name)}
                  disabled={playingGame === t.name || readyGame === t.name}
                  className={`w-full flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 mt-auto ${
                    playingGame === t.name
                      ? "bg-red-100 text-red-600 cursor-wait"
                      : readyGame === t.name
                        ? "bg-red-200 text-red-600"
                        : "bg-red-600 text-white shadow-md shadow-red-600/25 hover:bg-red-700 hover:scale-[1.02] active:scale-95"
                  }`}
                >
                  {playingGame === t.name ? (
                    <>
                      <Loader2 size={13} className="animate-spin" />
                      Loading
                    </>
                  ) : readyGame === t.name ? (
                    <>
                      <Check size={13} />
                      Ready!
                    </>
                  ) : (
                    <>
                      <Play size={12} fill="currentColor" />
                      Play Now
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap gap-2 mt-4">
          {tournamentRewards.map((r) => (
            <span
              key={r.name}
              className="flex items-center gap-1.5 bg-red-50 text-red-600 px-3 py-1.5 rounded-full text-xs font-semibold border border-red-200 hover:bg-red-100 transition-colors duration-200"
            >
              <r.icon size={13} />
              {r.name}
            </span>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
        <div className="bg-linear-to-r from-red-600 to-red-500 px-4 py-3 flex items-center gap-2">
          <Star size={16} className="text-white" />
          <span className="text-white font-bold text-sm">
            Rewards You Can Earn
          </span>
        </div>
        <div className="p-3 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4">
          {rewardsEarnable.map((r) => (
            <div
              key={r.name}
              className="flex items-center gap-3 py-3 px-3 rounded-xl hover:bg-red-50 hover:translate-x-1 transition-all duration-200"
            >
              <div className="w-9 h-9 bg-red-50 rounded-xl flex items-center justify-center shrink-0">
                <r.icon size={18} className="text-red-600" />
              </div>
              <span className="text-sm font-medium text-gray-900">
                {r.name}
              </span>
              <ChevronRight size={14} className="text-gray-300 ml-auto" />
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
        <div className="bg-linear-to-r from-red-600 to-red-500 px-4 py-3 flex items-center gap-2">
          <Trophy size={16} className="text-white" />
          <span className="text-white font-bold text-sm">Achievements</span>
        </div>
        <div className="p-4 flex flex-wrap gap-3">
          {achievements.map((a) => (
            <div
              key={a.name}
              className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl border border-gray-200 bg-white"
            >
              <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 bg-red-50">
                <a.icon size={18} className="text-red-600" />
              </div>
              <span className="text-sm font-semibold text-gray-900">
                {a.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
        <div className="lg:col-span-3 bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
          <div className="bg-linear-to-r from-red-600 to-red-500 px-4 py-3 flex items-center gap-2">
            <Gamepad2 size={16} className="text-white" />
            <span className="text-white font-bold text-sm">
              My Gaming Profile
            </span>
          </div>
          <div className="p-4 grid grid-cols-2 sm:grid-cols-3 gap-3">
            {profileStats.map((stat) => (
              <div
                key={stat.label}
                className="p-3 bg-gray-50 rounded-xl hover:bg-red-50/50 transition-colors duration-200 group"
              >
                <div className="flex items-center gap-2 mb-1">
                  <stat.icon
                    size={16}
                    className="text-red-600 group-hover:scale-110 transition-transform duration-200"
                  />
                  <span className="text-[11px] text-gray-500 font-medium">
                    {stat.label}
                  </span>
                </div>
                <p className="text-xl font-extrabold text-gray-900 pl-6">
                  {stat.value}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm flex flex-col">
          <div className="bg-linear-to-r from-red-600 to-red-500 px-4 py-3 flex items-center gap-2">
            <Share2 size={16} className="text-white" />
            <span className="text-white font-bold text-sm">
              Referral Rewards
            </span>
          </div>
          <div className="p-4 flex flex-col flex-1 justify-center">
            <p className="text-sm text-gray-500 mb-4">
              Invite friends and earn exclusive rewards.
            </p>
            <div className="flex flex-wrap gap-2 mb-4">
              {referralRewards.map((r) => (
                <span
                  key={r.name}
                  className="flex items-center gap-1.5 bg-red-50 text-red-600 border border-red-200 px-3 py-1.5 rounded-xl text-xs font-semibold"
                >
                  <r.icon size={14} />
                  {r.name}
                </span>
              ))}
            </div>
            {showInviteSuccess ? (
              <div className="flex items-center justify-center gap-2 bg-red-50 border-2 border-red-200 text-red-600 px-4 py-2.5 rounded-xl text-sm font-bold">
                <Check size={16} />
                Invite link copied!
              </div>
            ) : (
              <button
                onClick={handleInvite}
                className="flex items-center justify-center gap-2 bg-red-600 text-white px-4 py-2.5 rounded-xl text-sm font-bold w-full shadow-md shadow-red-600/20 hover:bg-red-700 hover:shadow-lg hover:scale-[1.02] active:scale-95 transition-all duration-200"
              >
                <Users size={16} />
                Invite Friends
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
        <div className="bg-linear-to-r from-red-600 to-red-500 px-4 py-3 flex items-center gap-2">
          <Sparkles size={16} className="text-white" />
          <span className="text-white font-bold text-sm">
            Advanced Features
          </span>
        </div>
        <div className="p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {advancedFeatures.map((feature) => (
            <div
              key={feature.title}
              className="p-4 rounded-xl border border-gray-200 bg-gray-50 hover:bg-white hover:shadow-md hover:border-red-200 hover:-translate-y-0.5 transition-all duration-300 group"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-11 h-11 bg-red-50 rounded-xl flex items-center justify-center group-hover:bg-red-100 group-hover:scale-110 transition-all duration-300 shrink-0">
                  <feature.icon size={22} className="text-red-600" />
                </div>
                <h4 className="text-sm font-bold text-gray-900">
                  {feature.title}
                </h4>
              </div>
              <p className="text-sm text-gray-500 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Gaming;
