import React, { useState } from 'react';
import { ClientDetails } from '../types';

interface InputFormProps {
  onSubmit: (data: ClientDetails) => void;
  isLoading: boolean;
}

const InputForm: React.FC<InputFormProps> = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = useState<ClientDetails>({
    clientName: '',
    projectName: '',
    projectType: 'Wedding',
    projectDate: '',
    location: '',
    budgetRange: '',
    notes: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-800 shadow-xl h-full flex flex-col no-print">
      <h2 className="text-2xl font-serif text-gold-500 mb-6 border-b border-zinc-800 pb-2">
        Project Details
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-4 flex-grow overflow-y-auto pr-2 custom-scrollbar">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-xs text-zinc-400 uppercase tracking-wider font-semibold">Client Name</label>
            <input
              required
              name="clientName"
              value={formData.clientName}
              onChange={handleChange}
              placeholder="e.g. John & Jane Doe"
              className="w-full bg-zinc-950 border border-zinc-700 rounded-lg p-3 text-zinc-100 focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none transition-all placeholder-zinc-600"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-zinc-400 uppercase tracking-wider font-semibold">Project Name</label>
            <input
              required
              name="projectName"
              value={formData.projectName}
              onChange={handleChange}
              placeholder="e.g. Summer Wedding"
              className="w-full bg-zinc-950 border border-zinc-700 rounded-lg p-3 text-zinc-100 focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none transition-all placeholder-zinc-600"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs text-zinc-400 uppercase tracking-wider font-semibold">Project Type</label>
          <select
            name="projectType"
            value={formData.projectType}
            onChange={handleChange}
            className="w-full bg-zinc-950 border border-zinc-700 rounded-lg p-3 text-zinc-100 focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none transition-all"
          >
            <option value="Wedding">Wedding Film</option>
            <option value="Commercial">Brand Commercial</option>
            <option value="Music Video">Music Video</option>
            <option value="Event Coverage">Event Coverage</option>
            <option value="Real Estate">Real Estate Tour</option>
            <option value="Documentary">Documentary</option>
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-xs text-zinc-400 uppercase tracking-wider font-semibold">Date</label>
            <input
              type="date"
              name="projectDate"
              value={formData.projectDate}
              onChange={handleChange}
              className="w-full bg-zinc-950 border border-zinc-700 rounded-lg p-3 text-zinc-100 focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none transition-all"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-zinc-400 uppercase tracking-wider font-semibold">Location</label>
            <input
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="e.g. Napa Valley, CA"
              className="w-full bg-zinc-950 border border-zinc-700 rounded-lg p-3 text-zinc-100 focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none transition-all placeholder-zinc-600"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs text-zinc-400 uppercase tracking-wider font-semibold">Budget Range / Expectations</label>
          <input
            name="budgetRange"
            value={formData.budgetRange}
            onChange={handleChange}
            placeholder="e.g. $3k - $5k, or 'No Limit'"
            className="w-full bg-zinc-950 border border-zinc-700 rounded-lg p-3 text-zinc-100 focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none transition-all placeholder-zinc-600"
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs text-zinc-400 uppercase tracking-wider font-semibold">Notes / Vision / Details</label>
          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            placeholder="Describe any specific shots, mood, or special requirements..."
            rows={4}
            className="w-full bg-zinc-950 border border-zinc-700 rounded-lg p-3 text-zinc-100 focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none transition-all placeholder-zinc-600 resize-none"
          />
        </div>

        <div className="pt-4">
          <button
            type="submit"
            disabled={isLoading}
            className={`w-full py-4 px-6 rounded-lg font-bold text-lg uppercase tracking-widest transition-all
              ${isLoading 
                ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed' 
                : 'bg-gradient-to-r from-gold-500 to-gold-600 text-black hover:from-gold-400 hover:to-gold-500 hover:shadow-lg hover:shadow-gold-500/20 active:scale-[0.98]'
              }`}
          >
            {isLoading ? 'Generating Proposal...' : 'Create Quote'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default InputForm;
