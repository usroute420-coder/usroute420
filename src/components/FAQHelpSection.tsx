import React, { useState } from 'react';
import { 
  HelpCircle, 
  Search, 
  ChevronDown, 
  ChevronUp, 
  Send, 
  CheckCircle2, 
  Mail, 
  MessageSquare, 
  HeartHandshake, 
  ShieldCheck, 
  ArrowRight,
  Sparkles,
  BookOpen
} from 'lucide-react';
import { ROUTE420_FAQS, FAQItem } from '../data/faqs';

interface FAQHelpSectionProps {
  setActiveTab: (tab: string) => void;
}

export const FAQHelpSection: React.FC<FAQHelpSectionProps> = ({ setActiveTab }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [expandedId, setExpandedId] = useState<string | null>(ROUTE420_FAQS[0].id);

  // Contact form state
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactTopic, setContactTopic] = useState('New Patient Basics');
  const [contactMessage, setContactMessage] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);

  const categories = ['All', 'Products & Regulations', 'Dispensary Visits', 'Health & Safety', 'PA Card & Program'];

  const filteredFaqs = ROUTE420_FAQS.filter(faq => {
    const matchesCategory = selectedCategory === 'All' || faq.category === selectedCategory;
    const q = searchQuery.toLowerCase();
    const matchesSearch = 
      faq.question.toLowerCase().includes(q) ||
      faq.shortAnswer.toLowerCase().includes(q) ||
      faq.detailedAnswer.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactMessage.trim()) return;
    setFormSubmitted(true);
    setTimeout(() => {
      setContactName('');
      setContactEmail('');
      setContactMessage('');
    }, 1000);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-14">
      
      {/* 4. Frequently Asked Questions Hero Header */}
      <section className="bg-white rounded-2xl border-2 border-slate-200 p-6 sm:p-10 shadow-sm space-y-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-900 text-xs font-bold uppercase tracking-wider mb-2 border border-blue-200">
            <HelpCircle className="w-3.5 h-3.5 text-blue-700" />
            <span>Section 4 • Straightforward Answers</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-serif font-black text-slate-900">
            Frequently Asked Questions
          </h1>
          <p className="text-slate-600 text-sm mt-1 max-w-2xl leading-relaxed">
            Get clear, honest, and regulation-grounded answers to the most common questions new Pennsylvania patients ask.
          </p>
        </div>

        {/* Search & Category Filter */}
        <div className="flex flex-col sm:flex-row gap-3 items-center justify-between pt-2">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
            <input
              type="text"
              placeholder="Search questions (e.g. alcohol, returns, tipping)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-300 text-xs sm:text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap gap-1.5 self-start sm:self-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-blue-900 text-yellow-300 font-bold'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* FAQs Accordion List */}
        <div className="space-y-3 pt-2">
          {filteredFaqs.map((faq) => {
            const isExpanded = expandedId === faq.id;
            return (
              <div
                key={faq.id}
                className="border-2 border-slate-200 rounded-xl overflow-hidden transition-all bg-white"
              >
                <button
                  onClick={() => setExpandedId(isExpanded ? null : faq.id)}
                  className="w-full p-5 text-left flex items-start justify-between gap-4 bg-slate-50 hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-blue-900 bg-blue-100 px-2 py-0.5 rounded">
                      {faq.category}
                    </span>
                    <h2 className="text-base sm:text-lg font-serif font-bold text-slate-900">
                      {faq.question}
                    </h2>
                    {!isExpanded && (
                      <p className="text-xs text-slate-500 line-clamp-1">{faq.shortAnswer}</p>
                    )}
                  </div>
                  <div className="shrink-0 mt-1">
                    {isExpanded ? (
                      <ChevronUp className="w-5 h-5 text-slate-500" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-slate-500" />
                    )}
                  </div>
                </button>

                {isExpanded && (
                  <div className="p-6 bg-white border-t-2 border-slate-200 space-y-3 text-sm leading-relaxed text-slate-700">
                    <div className="p-3 bg-yellow-50 rounded-lg text-xs font-semibold text-blue-950 border border-yellow-300">
                      <strong>Summary:</strong> {faq.shortAnswer}
                    </div>
                    <div className="text-slate-600 text-xs sm:text-sm space-y-3 leading-relaxed">
                      {faq.detailedAnswer.split('\n\n').map((paragraph, idx) => {
                        const rawLines = paragraph.split('\n').map(l => l.trim()).filter(Boolean);
                        const hasBullets = rawLines.some(l => l.startsWith('•'));
                        
                        if (hasBullets) {
                          const introLines = rawLines.filter(l => !l.startsWith('•'));
                          const bulletLines = rawLines.filter(l => l.startsWith('•'));
                          return (
                            <div key={idx} className="space-y-2">
                              {introLines.map((intro, iIdx) => (
                                <p key={iIdx} className="font-medium text-slate-800">{intro}</p>
                              ))}
                              <ul className="space-y-2">
                                {bulletLines.map((line, lIdx) => {
                                  const clean = line.replace(/^•\s*/, '');
                                  const colonIndex = clean.indexOf(':');
                                  if (colonIndex > 0 && colonIndex < 35) {
                                    return (
                                      <li key={lIdx} className="flex items-start gap-2">
                                        <span className="text-blue-900 font-bold mt-0.5">•</span>
                                        <span>
                                          <strong className="text-slate-900 font-semibold">{clean.substring(0, colonIndex + 1)}</strong>
                                          {clean.substring(colonIndex + 1)}
                                        </span>
                                      </li>
                                    );
                                  }
                                  return (
                                    <li key={lIdx} className="flex items-start gap-2">
                                      <span className="text-blue-900 font-bold mt-0.5">•</span>
                                      <span>{clean}</span>
                                    </li>
                                  );
                                })}
                              </ul>
                            </div>
                          );
                        }

                        return (
                          <p key={idx} className="whitespace-pre-line">
                            {paragraph}
                          </p>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          {filteredFaqs.length === 0 && (
            <div className="p-8 text-center text-xs text-slate-500 bg-slate-50 rounded-xl">
              No matching questions found. Have a specific question? Ask our educational team below!
            </div>
          )}
        </div>
      </section>

      {/* 8. Help & Contact Section */}
      <section className="bg-gradient-to-r from-blue-950 via-blue-900 to-slate-950 text-white rounded-2xl p-6 sm:p-10 shadow-xl space-y-8 border-b-4 border-yellow-400">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-400 text-blue-950 text-xs font-bold uppercase tracking-wider">
            <HeartHandshake className="w-3.5 h-3.5" />
            <span>Section 8 • Patient Support</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-serif font-black text-white">
            Questions? We’re Here to Help.
          </h2>

          <div className="prose prose-invert max-w-none text-blue-100 text-sm sm:text-base leading-relaxed space-y-2">
            <p className="text-lg text-yellow-300 font-semibold">
              No question is too basic. If something doesn't make sense, let us know. We’re here to help make the learning process less confusing.
            </p>
            <p>
              Explore our guides, revisit a topic, or contact the Route 420 team for educational support.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              onClick={() => setActiveTab('new-patients')}
              className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold inline-flex items-center gap-2 transition-colors border border-white/20 cursor-pointer"
            >
              <BookOpen className="w-4 h-4 text-yellow-400" />
              <span>Browse Guides</span>
            </button>
            <button
              onClick={() => setActiveTab('cheat-sheet')}
              className="px-5 py-3 rounded-xl bg-yellow-400 hover:bg-yellow-300 text-blue-950 text-xs font-bold inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-blue-950" />
              <span>Download Cheat Sheet</span>
            </button>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-blue-900/60 rounded-xl p-6 border border-blue-700/60">
          <h3 className="text-xl font-serif font-bold text-white mb-1">
            Send an Educational Question to Route 420
          </h3>
          <p className="text-xs text-blue-200 mb-6 font-medium">
            We provide patient-first educational clarifications. We never sell products or give personalized medical prescriptions.
          </p>

          {formSubmitted ? (
            <div className="p-6 bg-blue-950 border-2 border-yellow-400 rounded-xl text-center space-y-3">
              <CheckCircle2 className="w-10 h-10 text-yellow-400 mx-auto" />
              <h4 className="text-lg font-serif font-bold text-white">Message Received with Care!</h4>
              <p className="text-xs text-blue-100 max-w-md mx-auto">
                Thank you for reaching out. We will review your educational question and follow up. In the meantime, remember the golden rule: <strong>Slow and Low!</strong>
              </p>
              <button
                onClick={() => setFormSubmitted(false)}
                className="mt-2 text-xs text-yellow-300 underline font-bold cursor-pointer"
              >
                Send Another Question
              </button>
            </div>
          ) : (
            <form onSubmit={handleContactSubmit} className="space-y-4 text-xs sm:text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-blue-100 mb-1">
                    Your Name (or preferred nickname)
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Alex"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-blue-950 border border-blue-700 text-white placeholder-blue-300 text-xs focus:ring-2 focus:ring-yellow-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-blue-100 mb-1">
                    Email Address (for our reply)
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="alex@example.com"
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-blue-950 border border-blue-700 text-white placeholder-blue-300 text-xs focus:ring-2 focus:ring-yellow-400 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-blue-100 mb-1">
                  Topic of Question
                </label>
                <select
                  value={contactTopic}
                  onChange={(e) => setContactTopic(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-blue-950 border border-blue-700 text-white text-xs focus:ring-2 focus:ring-yellow-400 focus:outline-none"
                >
                  <option>New Patient Basics</option>
                  <option>Slow and Low Dosing Guidance</option>
                  <option>First Dispensary Visit Questions</option>
                  <option>Pennsylvania DOH Card Registration</option>
                  <option>Product Formats & Terpenes</option>
                  <option>Other Educational Clarification</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-blue-100 mb-1">
                  How can we help make this easier to understand?
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Tell us what you're curious or uncertain about. No question is too simple..."
                  value={contactMessage}
                  onChange={(e) => setContactMessage(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-blue-950 border border-blue-700 text-white placeholder-blue-300 text-xs focus:ring-2 focus:ring-yellow-400 focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-between pt-2">
                <span className="text-[11px] text-blue-300 font-medium">
                  Strict Privacy: We never sell or share your contact info.
                </span>

                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-yellow-400 hover:bg-yellow-300 text-blue-950 font-bold text-xs sm:text-sm inline-flex items-center gap-2 transition-colors cursor-pointer shadow-sm"
                >
                  <Send className="w-4 h-4 text-blue-950" />
                  <span>Send Question</span>
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Regulatory Disclaimer */}
        <div className="p-4 rounded-xl bg-blue-950/60 border border-blue-800 text-[11px] text-blue-200 leading-relaxed text-center">
          <em>Route 420 provides educational information and is not a substitute for advice from your healthcare professional. Follow your clinician's guidance and product instructions. Do not drive or operate machinery while impaired, and keep cannabis securely away from children and pets.</em>
        </div>
      </section>

    </div>
  );
};
