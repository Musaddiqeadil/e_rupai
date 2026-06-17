import { Coins } from "lucide-react";

const Header = () => {
  return (
    <header className="bg-slate-900 text-white px-4 py-3 md:px-6 md:py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 md:w-11 md:h-11 bg-red-600 rounded-full flex items-center justify-center">
            <Coins size={20} className="text-white" />
          </div>
          <div>
            <h1 className="text-base md:text-lg font-bold tracking-wide">E-RUPAI COIN</h1>
            <p className="text-xs text-slate-300">Digital Rewards & Gifting Platform</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 md:w-10 md:h-10 bg-red-500 rounded-full flex items-center justify-center text-sm font-bold border-2 border-red-200">
            ER
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
