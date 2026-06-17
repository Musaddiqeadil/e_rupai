import { FileText } from "lucide-react";
import { termsSections } from "../data/termsData";

const Terms = () => {
  return (
    <div className="p-4 md:p-6">
      <div className="flex items-center gap-3 mb-6">
        <FileText size={22} className="text-red-600" />
        <h2 className="text-xl font-bold text-gray-900">Terms & Conditions</h2>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-4 mb-5">
        <p className="text-sm text-gray-500 leading-relaxed">
          By using the E-Rupai platform, you agree to the following terms and conditions. Please read them carefully before creating an account or making any transactions.
        </p>
      </div>

      <div className="space-y-5">
        {termsSections.map((section, sIdx) => (
          <div key={section.title} className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
            <div className={`${section.color} flex items-center gap-2 px-4 py-2.5 text-white font-semibold text-sm`}>
              <section.icon size={16} />
              <h3>{section.title}</h3>
            </div>
            <div className="p-4">
              <ul className="space-y-3">
                {section.points.map((point, pIdx) => (
                  <li key={pIdx} className="flex items-start gap-3">
                    <span className="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center text-xs font-bold text-gray-500 shrink-0 mt-0.5">
                      {sIdx + 1}.{pIdx + 1}
                    </span>
                    <p className="text-sm text-gray-900 leading-relaxed">{point}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Terms;
