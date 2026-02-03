import React, { useState } from 'react';
import { Sparkles, Send, Loader2 } from 'lucide-react';
import { getAiRecommendation } from '../services/geminiService';

const AiWaiter: React.FC = () => {
  const [input, setInput] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    setLoading(true);
    setResponse('');
    
    // Simulate slight network delay for realism + api call
    const result = await getAiRecommendation(input);
    
    setLoading(false);
    setResponse(result);
  };

  return (
    <section id="ai-waiter" className="py-20 bg-brand-dark text-white relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-orange rounded-full mix-blend-multiply filter blur-3xl opacity-20 transform translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-green rounded-full mix-blend-multiply filter blur-3xl opacity-20 transform -translate-x-1/2 translate-y-1/2"></div>

      <div className="max-w-4xl mx-auto px-4 relative z-10">
        <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-1 rounded-full text-brand-light text-sm font-bold mb-4 border border-white/10">
                <Sparkles size={16} />
                <span>Powered by AI</span>
            </div>
            <h2 className="text-4xl font-serif font-bold mb-4">Can't Decide? Ask the AI Waiter</h2>
            <p className="text-gray-300 max-w-lg mx-auto">
                Tell us what you're craving—spicy, cheesy, Italian comfort, or Mexican spice—and our virtual waiter will suggest the perfect dish.
            </p>
        </div>

        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 md:p-10 border border-white/10 shadow-2xl">
            {/* Output Area */}
            {response && (
                <div className="mb-8 bg-white/90 text-brand-dark p-6 rounded-xl border-l-4 border-brand-orange animate-fade-in-up">
                    <p className="font-serif text-lg leading-relaxed">
                        {response}
                    </p>
                </div>
            )}

            {/* Input Area */}
            <form onSubmit={handleAsk} className="relative">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="e.g., I want something spicy with pasta..."
                    className="w-full bg-black/40 border border-gray-600 rounded-full py-4 pl-6 pr-14 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-light focus:border-transparent transition-all"
                />
                <button 
                    type="submit" 
                    disabled={loading || !input}
                    className="absolute right-2 top-2 bg-brand-light text-brand-dark p-2 rounded-full hover:bg-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {loading ? <Loader2 size={24} className="animate-spin" /> : <Send size={24} />}
                </button>
            </form>
             <div className="mt-4 flex flex-wrap gap-2 justify-center text-sm">
                <span className="text-gray-400">Try asking:</span>
                <button onClick={() => setInput("Something healthy but filling")} className="text-brand-light hover:underline">"Something healthy"</button>
                <span className="text-gray-600">•</span>
                <button onClick={() => setInput("I love cheese and spicy food")} className="text-brand-light hover:underline">"Cheese & Spice"</button>
                <span className="text-gray-600">•</span>
                <button onClick={() => setInput("Surprise me with fusion")} className="text-brand-light hover:underline">"Surprise me"</button>
            </div>
        </div>
      </div>
    </section>
  );
};

export default AiWaiter;