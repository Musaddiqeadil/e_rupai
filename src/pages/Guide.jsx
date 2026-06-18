import { BookOpen } from "lucide-react";
import { guideSteps } from "../data/guideData";

const Guide = () => {
  return (
    <div className="p-4 md:p-6">
      <div className="flex items-center gap-3 mb-6">
        <BookOpen size={22} className="text-red-600" />
        <h2 className="text-xl font-bold text-gray-900">How It Works</h2>
      </div>

      <div className="space-y-5">
        {guideSteps.map((step) => (
          <div key={step.number} className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
            <div className={`${step.color} flex items-center gap-3 px-4 py-3 text-white`}>
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center text-sm font-bold">
                {step.number}
              </div>
              <div className="flex items-center gap-2">
                <step.icon size={18} />
                <h3 className="font-semibold text-sm">{step.title}</h3>
              </div>
            </div>
            <div className="p-4">
              <p className="text-sm text-gray-500 mb-4">{step.description}</p>
              <div className="space-y-3">
                {step.substeps.map((sub, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-red-50 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                      <sub.icon size={16} className="text-red-600" />
                    </div>
                    <div className="flex items-center gap-2 pt-1.5">
                      <span className="text-xs font-bold text-gray-500">{idx + 1}.</span>
                      <p className="text-sm text-gray-900">{sub.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Guide;
