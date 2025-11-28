import React, { useState } from 'react';
import InputForm from './components/InputForm';
import QuotePreview from './components/QuotePreview';
import { generateQuote } from './services/geminiService';
import { ClientDetails, QuoteData } from './types';

const App: React.FC = () => {
  const [quote, setQuote] = useState<QuoteData | null>(null);
  const [clientDetails, setClientDetails] = useState<ClientDetails | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (details: ClientDetails) => {
    setLoading(true);
    setError(null);
    setClientDetails(details);
    setQuote(null); // Clear previous quote while loading
    
    try {
      const generatedQuote = await generateQuote(details);
      setQuote(generatedQuote);
    } catch (err) {
      console.error(err);
      setError("Failed to generate quote. Please check your inputs and API Key, and try again.");
    } finally {
      setLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans flex flex-col">
      {/* App Header - Hidden on Print */}
      <header className="no-print border-b border-zinc-800 bg-zinc-900/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gold-500 rounded-sm flex items-center justify-center transform rotate-45">
              <div className="w-4 h-4 bg-zinc-900 transform -rotate-45"></div>
            </div>
            <h1 className="text-xl font-serif tracking-widest font-bold text-zinc-100">
              CINE<span className="text-gold-500">QUOTE</span>
            </h1>
          </div>
          <div className="flex items-center gap-4">
             {quote && (
               <button 
                onClick={handlePrint}
                className="bg-zinc-800 hover:bg-zinc-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
               >
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                 </svg>
                 Print / PDF
               </button>
             )}
          </div>
        </div>
      </header>

      <main className="flex-grow flex flex-col md:flex-row max-w-7xl mx-auto w-full p-4 md:p-6 gap-6">
        {/* Left Side: Inputs */}
        <div className="w-full md:w-1/3 lg:w-1/4 flex-shrink-0 no-print">
          <InputForm onSubmit={handleGenerate} isLoading={loading} />
        </div>

        {/* Right Side: Preview */}
        <div className="w-full md:w-2/3 lg:w-3/4 flex flex-col items-center">
          {error && (
            <div className="w-full bg-red-900/20 border border-red-800 text-red-200 p-4 rounded-lg mb-6 flex items-center gap-3">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {error}
            </div>
          )}
          
          {loading ? (
             <div className="flex flex-col items-center justify-center h-96 w-full bg-zinc-900 rounded-xl border border-zinc-800 animate-pulse">
                <div className="w-16 h-16 border-4 border-gold-500/30 border-t-gold-500 rounded-full animate-spin mb-6"></div>
                <div className="text-gold-500 font-serif text-xl animate-pulse">Crafting Proposal...</div>
                <div className="text-zinc-500 text-sm mt-2">Analyzing requirements & calculating costs</div>
             </div>
          ) : (
             <div className="w-full transform transition-all duration-500 ease-out origin-top">
                <QuotePreview 
                  quote={quote} 
                  client={clientDetails || {
                    clientName: '', projectName: '', projectType: '', projectDate: '', location: '', budgetRange: '', notes: ''
                  }} 
                />
             </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
