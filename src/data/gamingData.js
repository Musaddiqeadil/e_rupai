import {
  Disc3,
  Clover,
  CreditCard,
  Brain,
  Palette,
  HelpCircle,
  Puzzle,
  Calculator,
  Zap,
  Spade,
  Swords,
  Users,
  Trophy,
  CalendarCheck,
  Flame,
  Target,
  ListChecks,
  Globe,
  Crown,
  Coins,
  Medal,
  Calendar,
  Star,
  Award,
  Gift,
  Ticket,
  Sparkles,
  Gamepad2,
  TrendingUp,
  ThumbsDown,
  Hash,
  ShieldCheck,
  Bot,
  Layers,
  UsersRound,
  Monitor,
  Gem,
  Store,
} from "lucide-react";

export const gameCategories = [
  {
    title: "Casual Games",
    items: [
      { name: "Spin Wheel", icon: Disc3 },
      { name: "Lucky Draw", icon: Clover },
      { name: "Scratch Cards", icon: CreditCard },
      { name: "Memory Match", icon: Brain },
      { name: "Color Prediction", icon: Palette },
    ],
  },
  {
    title: "Skill-Based Games",
    items: [
      { name: "Quiz Challenges", icon: HelpCircle },
      { name: "Puzzle Games", icon: Puzzle },
      { name: "Math Challenges", icon: Calculator },
      { name: "Reflex Games", icon: Zap },
      { name: "Card Games", icon: Spade },
    ],
  },
  {
    title: "Multiplayer Games",
    items: [
      { name: "1v1 Battles", icon: Swords },
      { name: "Team Competitions", icon: Users },
      { name: "Tournament Matches", icon: Trophy },
    ],
  },
  {
    title: "Daily Rewards",
    items: [
      { name: "Daily Login Bonus", icon: CalendarCheck },
      { name: "Streak Rewards", icon: Flame },
      { name: "Daily Challenges", icon: Target },
      { name: "Weekly Missions", icon: ListChecks },
    ],
  },
];

export const dailyRewards = [
  { day: 1, reward: "10 Coins", icon: Coins },
  { day: 2, reward: "20 Coins", icon: Coins },
  { day: 3, reward: "30 Coins", icon: Coins },
  { day: 4, reward: "40 Coins", icon: Coins },
  { day: 5, reward: "50 Coins", icon: Coins },
  { day: 6, reward: "75 Coins", icon: Coins },
  { day: 7, reward: "Bonus Gift Box", icon: Gift },
];

export const leaderboardTabs = [
  {
    title: "Global Ranking",
    icon: Globe,
    items: ["Top Players", "Most Coins Earned", "Most Wins"],
  },
  {
    title: "Monthly Ranking",
    icon: Calendar,
    items: ["Monthly Champions", "Special Rewards"],
  },
  {
    title: "Friends Ranking",
    icon: Users,
    items: ["Compare with Friends", "Challenge Friends"],
  },
];

export const tournaments = [
  { name: "Weekly Tournament", icon: Trophy, status: "Live" },
  { name: "Weekend Battle Arena", icon: Swords, status: "Upcoming" },
  { name: "Festival Events", icon: Sparkles, status: "Coming Soon" },
];

export const tournamentRewards = [
  { name: "Coins", icon: Coins },
  { name: "Gift Boxes", icon: Gift },
  { name: "Special Badges", icon: ShieldCheck },
  { name: "Exclusive Titles", icon: Crown },
];

export const rewardsEarnable = [
  { name: "E-Rupai Coins", icon: Coins },
  { name: "Reward Points", icon: Star },
  { name: "Experience Points (XP)", icon: TrendingUp },
  { name: "Achievement Badges", icon: Award },
];

export const achievements = [
  { name: "First Win", icon: Trophy },
  { name: "7-Day Streak", icon: Flame },
  { name: "Top 100 Player", icon: Medal },
  { name: "Tournament Champion", icon: Crown },
  { name: "Gift Master", icon: Gift },
];

export const referralRewards = [
  { name: "Bonus Coins", icon: Coins },
  { name: "Event Tickets", icon: Ticket },
  { name: "Exclusive Rewards", icon: Sparkles },
];

export const profileStats = [
  { label: "Total Games Played", value: "248", icon: Gamepad2 },
  { label: "Wins", value: "156", icon: Trophy },
  { label: "Losses", value: "92", icon: ThumbsDown },
  { label: "Coins Earned", value: "12,450", icon: Coins },
  { label: "Current Rank", value: "#47", icon: Hash },
  { label: "Achievements", value: "14", icon: Award },
];

export const advancedFeatures = [
  {
    title: "AI Matchmaking",
    icon: Bot,
    description: "Match players with similar skill levels for fair and competitive gameplay.",
  },
  {
    title: "Seasonal Battle Pass",
    icon: Layers,
    description: "Unlock Free and Premium reward tracks with exclusive items every season.",
  },
  {
    title: "Clan / Guild System",
    icon: UsersRound,
    description: "Create teams, join group competitions, and earn clan-exclusive rewards.",
  },
  {
    title: "Esports Arena",
    icon: Monitor,
    description: "Compete in sponsored tournaments, cash prize events, and competitive leagues.",
  },
  {
    title: "NFT / Collectible Rewards",
    icon: Gem,
    description: "Earn unique badges, limited event items, and digital collectibles (coming soon).",
  },
  {
    title: "Reward Marketplace",
    icon: Store,
    description: "Redeem coins and points for premium items, event tickets, and special rewards.",
  },
];
