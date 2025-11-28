import React from 'react';
import { QuoteData, ClientDetails } from '../types';

interface QuotePreviewProps {
  quote: QuoteData | null;
  client: ClientDetails;
}

const QuotePreview: React.FC<QuotePreviewProps> = ({ quote, client }) => {
  if (!quote) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-zinc-600 p-12 border-2 border-dashed border-zinc-800 rounded-xl bg-zinc-900/50">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mb-4 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        <p className="text-lg font-light text-center">Fill out the details to generate a cinematic proposal.</p>
      </div>
    );
  }

  const imageUrl = `https://picsum.photos/800/400?grayscale&blur=2&random=${Math.floor(Math.random() * 100)}`;

  return (
    <div className="quote-container bg-white text-zinc-900 w-full max-w-4xl mx-auto shadow-2xl rounded-sm overflow-hidden flex flex-col min-h-[800px]">
      {/* Header Image Area */}
      <div className="relative h-64 bg-zinc-900 overflow-hidden print-header">
        <img 
          src={imageUrl} 
          alt="Mood" 
          className="w-full h-full object-cover opacity-60 mix-blend-overlay" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 to-transparent"></div>
        <div className="absolute bottom-0 left-0 p-8 w-full">
           <div className="flex justify-between items-end">
             <div>
                <h1 className="text-4xl md:text-5xl font-serif text-white mb-2 leading-tight">
                  {quote.title}
                </h1>
                <p className="text-gold-500 text-sm uppercase tracking-[0.2em] font-medium">
                  Videography Proposal
                </p>
             </div>
             <div className="hidden md:block text-right">
                <div className="text-zinc-400 font-light text-sm">Prepared For</div>
                <div className="text-white text-xl font-serif">{client.clientName}</div>
             </div>
           </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-grow p-8 md:p-12 bg-zinc-50 flex flex-col gap-10">
        
        {/* Intro Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-b border-zinc-200 pb-10">
          <div className="md:col-span-1 space-y-4">
             <div>
               <h3 className="text-xs uppercase tracking-widest text-zinc-500 mb-1">Date</h3>
               <p className="font-medium text-zinc-900">{client.projectDate || 'TBD'}</p>
             </div>
             <div>
               <h3 className="text-xs uppercase tracking-widest text-zinc-500 mb-1">Location</h3>
               <p className="font-medium text-zinc-900">{client.location || 'TBD'}</p>
             </div>
             <div>
               <h3 className="text-xs uppercase tracking-widest text-zinc-500 mb-1">Timeline</h3>
               <p className="font-medium text-zinc-900">{quote.timeline}</p>
             </div>
          </div>
          
          <div className="md:col-span-2">
            <h3 className="text-xl font-serif text-zinc-900 mb-4 border-l-4 border-gold-500 pl-4">Creative Vision</h3>
            <p className="text-zinc-700 leading-relaxed font-light text-lg">
              {quote.creativeVision}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {quote.moodKeywords.map((keyword, i) => (
                <span key={i} className="px-3 py-1 bg-zinc-200 text-zinc-600 text-xs uppercase tracking-wider rounded-full">
                  {keyword}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Deliverables & Investment */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          
          {/* Left: Deliverables */}
          <div>
            <h3 className="text-2xl font-serif text-zinc-900 mb-6 flex items-center gap-3">
              <span className="w-8 h-[1px] bg-zinc-400"></span> Deliverables
            </h3>
            <ul className="space-y-4">
              {quote.deliverables.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="text-gold-500 mt-1">✦</span>
                  <span className="text-zinc-700 font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Investment Breakdown */}
          <div className="bg-zinc-100 p-8 rounded-lg border border-zinc-200">
             <h3 className="text-2xl font-serif text-zinc-900 mb-6">Investment</h3>
             <div className="space-y-4 mb-8">
               {quote.lineItems.map((item, idx) => (
                 <div key={idx} className="flex justify-between items-baseline group">
                   <div className="pr-4">
                     <span className="text-zinc-800 font-medium">{item.description}</span>
                     {item.details && <p className="text-xs text-zinc-500 mt-0.5">{item.details}</p>}
                   </div>
                   <div className="text-zinc-600 font-mono text-sm relative">
                    <span className="hidden group-hover:inline absolute right-full mr-2 text-xs text-zinc-400">USD</span>
                    ${item.price.toLocaleString()}
                   </div>
                 </div>
               ))}
             </div>
             
             <div className="border-t border-zinc-300 pt-6 flex justify-between items-end">
               <span className="text-zinc-500 uppercase tracking-widest text-sm font-semibold">Estimated Total</span>
               <span className="text-4xl font-serif text-zinc-900">${quote.totalPrice.toLocaleString()}</span>
             </div>
          </div>
        </div>

      </div>

      {/* Footer */}
      <div className="bg-zinc-900 text-zinc-400 py-8 px-12 flex justify-between items-center text-sm print-footer">
        <div>
          <p>© {new Date().getFullYear()} CineQuote Studios</p>
        </div>
        <div className="italic font-serif">
          Bringing your vision to life.
        </div>
      </div>
    </div>
  );
};

export default QuotePreview;
