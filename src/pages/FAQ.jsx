import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { faqData } from "../data/faqData";

const AccordionItem = ({ question, answer }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-gray-200 last:border-b-0">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-3.5 px-4 text-left hover:bg-gray-50 transition"
      >
        <span className="text-sm font-medium text-gray-900 pr-4">{question}</span>
        <ChevronDown
          size={18}
          className={`text-gray-500 shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <div className="px-4 pb-4">
          <p className="text-sm text-gray-500 leading-relaxed">{answer}</p>
        </div>
      )}
    </div>
  );
};

const FAQ = () => {
  return (
    <div className="p-4 md:p-6">
      <div className="flex items-center gap-3 mb-6">
        <HelpCircle size={22} className="text-red-600" />
        <h2 className="text-xl font-bold text-gray-900">Frequently Asked Questions</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {faqData.map((section) => (
          <div key={section.category} className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
            <div className={`${section.color} flex items-center gap-2 px-4 py-2.5 text-white font-semibold text-sm`}>
              <section.icon size={16} />
              <h3>{section.category}</h3>
            </div>
            <div>
              {section.questions.map((item) => (
                <AccordionItem key={item.q} question={item.q} answer={item.a} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQ;
