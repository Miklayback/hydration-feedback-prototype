import { useEffect, useState } from "react";

const fixedPrompt =
  "Based on your profile and today's activity, generate a short hydration feedback message.";

const fullFeedback =
  "Great job staying active today. Try drinking another 500 mL of water over the next two hours to support recovery and maintain steady energy.";

function TypingMessage({ text, speed = 25, start }) {
  const [displayedText, setDisplayedText] = useState("");

  useEffect(() => {
    if (!start) return;

    let index = 0;
    setDisplayedText("");

    const interval = setInterval(() => {
      index += 1;
      setDisplayedText(text.slice(0, index));

      if (index >= text.length) {
        clearInterval(interval);
      }
    }, speed);

    return () => clearInterval(interval);
  }, [text, speed, start]);

  return (
    <p className="text-sm leading-6 text-gray-800 whitespace-pre-wrap">
      {displayedText}
      <span className="inline-block w-[7px] animate-pulse">|</span>
    </p>
  );
}

export default function App() {
  const [startTyping, setStartTyping] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setStartTyping(true);
    }, 900);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="w-[390px] h-[780px] rounded-[36px] border-8 border-black bg-white shadow-2xl overflow-hidden relative">
        <div className="h-full flex flex-col">
          <div className="px-5 pt-6 pb-4 border-b border-gray-200">
            <p className="text-xs uppercase tracking-[0.18em] text-gray-400">
              AI Hydration Coach
            </p>
            <h1 className="text-xl font-semibold text-gray-900 mt-2">
              Feedback Preview
            </h1>
          </div>

          <div className="flex-1 bg-gradient-to-b from-blue-50 to-white relative">
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-white rounded-t-[28px] shadow-[0_-10px_30px_rgba(0,0,0,0.08)] px-4 pt-4">
              <div className="space-y-3">
                <div className="flex justify-end">
                  <div className="max-w-[80%] rounded-2xl rounded-br-md bg-blue-600 px-4 py-3 text-sm text-white shadow">
                    {fixedPrompt}
                  </div>
                </div>

                <div className="flex justify-start">
                  <div className="max-w-[82%] rounded-2xl rounded-bl-md bg-gray-100 px-4 py-3 shadow-sm">
                    <TypingMessage text={fullFeedback} start={startTyping} />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="h-16 border-t border-gray-200 flex items-center justify-center text-xs text-gray-400">
            Prototype only
          </div>
        </div>
      </div>
    </div>
  );
}