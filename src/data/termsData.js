import {
  UserCheck,
  Coins,
  ArrowRightLeft,
  ArrowDownToLine,
  Ban,
  Building,
} from "lucide-react";

export const termsSections = [
  {
    title: "User Accounts",
    icon: UserCheck,
    color: "bg-red-600",
    points: [
      "Users must provide accurate and truthful information during registration.",
      "Each user is allowed only one active account on the platform.",
      "Accounts may be suspended or terminated for fraudulent or misleading activities.",
      "Users are responsible for maintaining the confidentiality of their login credentials.",
    ],
  },
  {
    title: "E-Rupai Coins",
    icon: Coins,
    color: "bg-violet-700",
    points: [
      "E-Rupai Coins are digital platform rewards/assets and do not constitute real currency or cryptocurrency.",
      "Coin values and conversion rates are determined by the platform and may change without prior notice.",
      "Purchased coins are non-refundable once used for gifts or transactions.",
      "Unused coins remain in your wallet and can be used for future transactions.",
    ],
  },
  {
    title: "Transactions",
    icon: ArrowRightLeft,
    color: "bg-green-700",
    points: [
      "Users are responsible for verifying recipient details before initiating any transfer or gift.",
      "Completed gift transfers cannot be reversed or refunded.",
      "All transactions are logged and may be reviewed for security and compliance purposes.",
      "The platform is not liable for transactions made to incorrect recipients due to user error.",
    ],
  },
  {
    title: "Withdrawals",
    icon: ArrowDownToLine,
    color: "bg-blue-700",
    points: [
      "All withdrawal requests are subject to platform verification and approval.",
      "Processing times may vary depending on the selected withdrawal method and banking partners.",
      "The platform reserves the right to delay or decline withdrawals flagged for suspicious activity.",
      "Applicable fees and minimum withdrawal limits are displayed in the Withdraw section of the app.",
    ],
  },
  {
    title: "Prohibited Activities",
    icon: Ban,
    color: "bg-amber-600",
    points: [
      "Creating fake or duplicate accounts is strictly prohibited.",
      "Engaging in fraudulent transactions or manipulation of the reward system.",
      "Exploitation of bugs, loopholes, or reward system vulnerabilities for personal gain.",
      "Unauthorized access to other users' accounts or platform infrastructure.",
      "Using automated bots or scripts to manipulate platform features.",
    ],
  },
  {
    title: "Platform Rights",
    icon: Building,
    color: "bg-slate-700",
    points: [
      "E-Rupai reserves the right to modify features, fees, conversion rates, and policies at any time.",
      "Accounts found violating these terms may be restricted, suspended, or permanently terminated.",
      "The platform may update these Terms & Conditions periodically. Continued use constitutes acceptance.",
      "E-Rupai is not liable for losses arising from user negligence, unauthorized access, or force majeure events.",
    ],
  },
];
