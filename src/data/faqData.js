import {
  Coins,
  Wallet,
  ShoppingCart,
  Gift,
  ArrowDownToLine,
  ShieldCheck,
} from "lucide-react";

export const faqData = [
  {
    category: "About E-Rupai Coin",
    icon: Coins,
    color: "bg-red-600",
    questions: [
      { q: "What is E-Rupai Coin?", a: "E-Rupai Coin is a digital reward currency used within the E-Rupai platform. It allows users to send gifts, earn rewards, and make transactions seamlessly within the ecosystem." },
      { q: "How does E-Rupai Coin work?", a: "Users purchase E-Rupai Coins through the platform, which can then be used to send gifts to other users. Recipients receive these gifts as reward points or beans that accumulate in their wallet and can be withdrawn." },
      { q: "Is E-Rupai Coin a cryptocurrency?", a: "No, E-Rupai Coin is not a cryptocurrency. It is a digital platform reward asset designed specifically for use within the E-Rupai gifting and rewards ecosystem." },
      { q: "What is the value of 1 E-Rupai Coin?", a: "The value of 1 E-Rupai Coin is determined by the platform and may vary based on current rates and promotions. Please check the app for the latest conversion rates." },
    ],
  },
  {
    category: "Wallet",
    icon: Wallet,
    color: "bg-violet-700",
    questions: [
      { q: "How do I create a wallet?", a: "Your wallet is automatically created when you register an account on E-Rupai. Simply sign up using your email or mobile number and your wallet will be ready to use." },
      { q: "How can I check my coin balance?", a: "Open the Wallet section from the main menu. Your current coin balance, along with recent transaction history, will be displayed on the wallet dashboard." },
      { q: "Can I transfer coins to another user?", a: "Yes, you can transfer coins to other registered users through the gifting feature. Select a recipient, choose a gift, and the coins will be deducted from your wallet." },
      { q: "Is there a wallet transaction history?", a: "Yes, your wallet maintains a complete transaction history. You can view all purchases, transfers, gifts sent, gifts received, and withdrawals from the transaction history section." },
    ],
  },
  {
    category: "Buying Coins",
    icon: ShoppingCart,
    color: "bg-green-700",
    questions: [
      { q: "How do I purchase E-Rupai Coins?", a: "Open your Wallet, tap 'Buy Coins', select the amount you wish to purchase, and complete the payment using your preferred payment method." },
      { q: "Which payment methods are supported?", a: "We support multiple payment methods including UPI, debit/credit cards, net banking, and popular mobile wallets. Available methods may vary by region." },
      { q: "Are there any transaction fees?", a: "Standard coin purchases have no additional transaction fees. However, certain payment methods or withdrawal options may have minimal processing charges. Check the fee schedule in the app for details." },
    ],
  },
  {
    category: "Gifts & Rewards",
    icon: Gift,
    color: "bg-amber-600",
    questions: [
      { q: "How can I send a gift using E-Rupai Coins?", a: "Navigate to the gifting section, choose a recipient from your contacts, select a gift from the available options, and confirm. The coin amount will be deducted from your wallet." },
      { q: "What happens when a gift is received?", a: "When a user receives a gift, it is converted into reward points or beans that are credited to their wallet. They receive a notification about the gift and can view it in their rewards section." },
      { q: "How are gifts converted into points/beans?", a: "Gifts are automatically converted into reward points or beans based on the platform's current conversion rate. The converted amount is instantly added to the recipient's wallet balance." },
      { q: "Can points be converted back into cash?", a: "Yes, accumulated reward points and beans can be withdrawn as cash through the withdrawal section, subject to minimum withdrawal limits and platform verification." },
    ],
  },
  {
    category: "Withdrawals",
    icon: ArrowDownToLine,
    color: "bg-blue-700",
    questions: [
      { q: "What is the minimum withdrawal amount?", a: "The minimum withdrawal amount varies based on the withdrawal method selected. Please check the Withdraw section in the app for current minimum limits." },
      { q: "How long does withdrawal processing take?", a: "Withdrawal requests are typically processed within 24-48 hours. Bank transfers may take an additional 1-3 business days depending on your bank." },
      { q: "Which withdrawal methods are available?", a: "Available withdrawal methods include bank transfer, UPI, and select mobile wallets. The options displayed may vary based on your region and account verification status." },
    ],
  },
  {
    category: "Security",
    icon: ShieldCheck,
    color: "bg-slate-700",
    questions: [
      { q: "How is my wallet protected?", a: "Your wallet is protected with multiple layers of security including encrypted transactions, two-factor authentication, and secure session management. All financial data is stored using industry-standard encryption." },
      { q: "What happens if I forget my password?", a: "You can reset your password using the 'Forgot Password' option on the login screen. A verification code will be sent to your registered email or phone number to complete the reset." },
      { q: "How can I report suspicious activity?", a: "If you notice any unauthorized transactions or suspicious activity, immediately contact our support team through the Help section in the app or email our security team. We recommend changing your password immediately." },
    ],
  },
];
