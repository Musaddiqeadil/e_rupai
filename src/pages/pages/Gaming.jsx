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

  return (
    <div className="p-4 md:p-6">
      <div className="bg-red-600 rounded-lg p-6 md:p-8 mb-6">
        <div className="flex items-center gap-3 mb-3">
          <Gamepad2 size={28} className="text-white" />
          <h2 className="text-2xl md:text-3xl font-bold text-white">
            Play. Earn. Win.
          </h2>
        </div>

        <p className="text-red-100 text-sm md:text-base mb-5">
          Turn your skills into rewards with E-Rupai Gaming.
        </p>

        <div className="flex flex-wrap gap-3">
          <button className="flex items-center gap-2 bg-white text-red-600 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-red-50 transition">
            <Play size={16} />
            Play Now
          </button>

          <button className="flex items-center gap-2 bg-white/15 text-white px-4 py-2 rounded-lg text-sm font-semibold border border-white/30 hover:bg-white/25 transition">
            <BarChart3 size={16} />
            View Leaderboard
          </button>
          <button className="flex items-center gap-2 bg-white/15 text-white px-4 py-2 rounded-lg text-sm font-semibold border border-white/30 hover:bg-white/25 transition">
            <Gift size={16} />
            My Rewards
          </button>
        </div>
      </div>

      <h3 className="text-lg font-bold text-gray-900 mb-4">Game Categories</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
        {gameCategories.map((category) => (
          <div
            key={category.title}
            className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden"
          >
            <div className="bg-red-600 px-4 py-2.5 text-white font-semibold text-sm flex items-center gap-2">
              <Gamepad2 size={16} />
              {category.title}
            </div>
            <div className="p-3">
              {category.items.map((game) => (
                <div
                  key={game.name}
                  className="flex items-center justify-between py-2.5 px-2 hover:bg-gray-50 rounded-lg transition cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-red-50 rounded-lg flex items-center justify-center">
                      <game.icon size={16} className="text-red-600" />
                    </div>
                    <span className="text-sm font-medium text-gray-900">
                      {game.name}
                    </span>
                  </div>
                  <ChevronRight size={16} className="text-gray-500" />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <h3 className="text-lg font-bold text-gray-900 mb-4">
        Daily Login Rewards
      </h3>
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-4 mb-6">
        <div className="flex items-center gap-2 mb-3">
          <Flame size={16} className="text-red-600" />
          <span className="text-sm font-semibold text-gray-900">
            Login every day to collect bonus coins
          </span>
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-7 gap-3">
          {dailyRewards.map((item) => (
            <div
              key={item.day}
              className={`flex flex-col items-center p-3 rounded-lg border ${item.day === 7 ? "border-red-200 bg-red-50" : "border-gray-200 bg-gray-50"}`}
            >
              <span className="text-xs font-bold text-gray-500 mb-1">
                Day {item.day}
              </span>
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center mb-1.5 ${item.day === 7 ? "bg-red-600" : "bg-red-100"}`}
              >
                <item.icon
                  size={18}
                  className={item.day === 7 ? "text-white" : "text-red-600"}
                />
              </div>
              <span
                className={`text-xs font-semibold text-center ${item.day === 7 ? "text-red-600" : "text-gray-900"}`}
              >
                {item.reward}
              </span>
            </div>
          ))}
        </div>
      </div>

      <h3 className="text-lg font-bold text-gray-900 mb-4">Leaderboard</h3>
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden mb-6">
        <div className="flex border-b border-gray-200">
          {leaderboardTabs.map((tab, idx) => (
            <button
              key={tab.title}
              onClick={() => setActiveLeaderboard(idx)}
              className={`flex-1 flex items-center justify-center gap-2 py-3 text-sm font-medium transition ${
                activeLeaderboard === idx
                  ? "text-red-600 border-b-2 border-red-600 bg-red-50"
                  : "text-gray-500 hover:text-gray-900 hover:bg-gray-50"
              }`}
            >
              <tab.icon size={16} />
              <span className="hidden sm:inline">{tab.title}</span>
            </button>
          ))}
        </div>
        <div className="p-4">
          {leaderboardTabs[activeLeaderboard].items.map((item, idx) => (
            <div
              key={idx}
              className="flex items-center gap-3 py-2.5 px-3 mb-2 last:mb-0 bg-gray-50 rounded-lg"
            >
              <span className="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center text-xs font-bold text-red-600">
                {idx + 1}
              </span>
              <span className="text-sm font-medium text-gray-900">{item}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-6">
        <div className="lg:col-span-2 bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
          <div className="bg-red-600 px-4 py-2.5 text-white font-semibold text-sm flex items-center gap-2">
            <Trophy size={16} />
            Tournaments & Events
          </div>
          <div className="p-4">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-2 px-3 text-xs font-bold text-gray-500">
                      Event
                    </th>
                    <th className="text-center py-2 px-3 text-xs font-bold text-gray-500">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {tournaments.map((t) => (
                    <tr
                      key={t.name}
                      className="border-b border-gray-100 last:border-b-0"
                    >
                      <td className="py-3 px-3">
                        <div className="flex items-center gap-2">
                          <t.icon size={16} className="text-red-600" />
                          <span className="font-medium text-gray-900">
                            {t.name}
                          </span>
                        </div>
                      </td>
                      <td className="py-3 px-3 text-center">
                        <span
                          className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                            t.status === "Live"
                              ? "bg-green-100 text-green-700"
                              : t.status === "Upcoming"
                                ? "bg-red-50 text-red-600"
                                : "bg-gray-100 text-gray-500"
                          }`}
                        >
                          {t.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex flex-wrap gap-2 mt-4 pt-3 border-t border-gray-200">
              {tournamentRewards.map((r) => (
                <span
                  key={r.name}
                  className="flex items-center gap-1.5 bg-red-50 text-red-600 px-2.5 py-1 rounded-full text-xs font-medium"
                >
                  <r.icon size={12} />
                  {r.name}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-4">
          <div className="flex items-center gap-2 mb-4">
            <Star size={16} className="text-red-600" />
            <h4 className="text-sm font-bold text-gray-900">
              Rewards You Can Earn
            </h4>
          </div>
          {rewardsEarnable.map((r, idx) => (
            <div
              key={r.name}
              className={`flex items-center gap-3 py-3 ${idx < rewardsEarnable.length - 1 ? "border-b border-gray-100" : ""}`}
            >
              <r.icon size={18} className="text-red-600" />
              <span className="text-sm text-gray-900">{r.name}</span>
            </div>
          ))}
        </div>
      </div>

      <h3 className="text-lg font-bold text-gray-900 mb-4">Achievements</h3>
      <div className="flex flex-wrap gap-3 mb-6">
        {achievements.map((a) => (
          <div
            key={a.name}
            className="flex items-center gap-2 bg-white border border-gray-200 rounded-full px-4 py-2 shadow-sm"
          >
            <a.icon size={16} className="text-red-600" />
            <span className="text-sm font-medium text-gray-900">{a.name}</span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-5 mb-6">
        <div className="lg:col-span-3 bg-white rounded-lg border border-gray-200 shadow-sm p-4">
          <h3 className="text-sm font-bold text-gray-900 mb-3">
            My Gaming Profile
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {profileStats.map((stat) => (
              <div
                key={stat.label}
                className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg"
              >
                <stat.icon size={20} className="text-red-600 shrink-0" />
                <div>
                  <p className="text-base font-bold text-gray-900 leading-tight">
                    {stat.value}
                  </p>
                  <p className="text-xs text-gray-500">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2 bg-white rounded-lg border border-gray-200 shadow-sm p-4">
          <div className="flex items-center gap-2 mb-3">
            <Share2 size={16} className="text-red-600" />
            <h3 className="text-sm font-bold text-gray-900">
              Referral Rewards
            </h3>
          </div>
          <p className="text-sm text-gray-500 mb-4">
            Invite friends and earn exclusive rewards.
          </p>
          <div className="flex flex-wrap gap-2 mb-4">
            {referralRewards.map((r) => (
              <span
                key={r.name}
                className="flex items-center gap-1.5 bg-red-50 text-red-600 border border-red-200 px-3 py-1.5 rounded-lg text-xs font-medium"
              >
                <r.icon size={14} />
                {r.name}
              </span>
            ))}
          </div>
          <button className="flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-red-700 transition w-full justify-center">
            <Users size={16} />
            Invite Friends
          </button>
        </div>
      </div>

      <h3 className="text-lg font-bold text-gray-900 mb-4">
        Advanced Features
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-6">
        {advancedFeatures.map((feature) => (
          <div
            key={feature.title}
            className="bg-white rounded-lg border border-gray-200 shadow-sm p-4"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-red-50 rounded-lg flex items-center justify-center">
                <feature.icon size={20} className="text-red-600" />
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
  );
};

export default Gaming;
