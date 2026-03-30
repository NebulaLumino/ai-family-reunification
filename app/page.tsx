'use client';
import { useState } from 'react';

const DESTINATIONS = ['United States', 'United Kingdom', 'Canada', 'Australia', 'Germany', 'France', 'Netherlands', 'Sweden', 'Spain', 'Italy', 'Japan', 'Singapore', 'New Zealand', 'Ireland'];
const RELATIONSHIPS = ['Spouse / Partner', 'Parent of Adult Citizen', 'Child (adult)', 'Child (minor)', 'Sibling', 'Fiancé(e)', 'Same-sex Partner'];
const PETITIONER_TYPES = ['U.S. Citizen', 'Permanent Resident (Green Card holder)', 'LPR applying for spouse', 'Citizen of ${destination}', 'Refugee / Asylee'];

export default function FamilyReunification() {
  const [destination, setDestination] = useState('');
  const [relationship, setRelationship] = useState('');
  const [petitioner, setPetitioner] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    if (!destination || !relationship) return;
    setLoading(true);
    setOutput('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: `You are an expert in immigration and family reunification visa processes. Generate a comprehensive family reunification application checklist and guide.

**Destination Country:** ${destination}
**Family Relationship:** ${relationship}
**Petitioner Status:** ${petitioner || 'Family member in destination country'}

Provide a detailed guide in markdown format:

## 📋 Complete Document Checklist
Comprehensive document requirements for ${destination} family reunification via ${relationship} petition:
- Identity documents (passport, birth certificate, marriage certificate)
- Proof of relationship (photos, correspondence, financial records)
- Petitioner documents (proof of status, income, address)
- Police clearance certificates (from all countries of residence)
- Medical examination requirements
- Translation and notarization requirements

## 📅 Processing Timelines & Priority
${destination} family visa processing:
- Current processing times by preference category
- Priority categories and queue jumping
- Quota limits by relationship type
- How to check case status

## 💰 Fee Breakdown
All costs associated with ${destination} family reunification:
- Government filing fees
- Legal/advisor costs
- Translation costs
- Medical exam costs
- Travel costs for interviews
- Affidavit of support costs

## 📝 Form-by-Form Guide
Required forms for ${destination} family reunification:
- Which forms to complete (e.g., I-130, I-485, FLR, etc.)
- How to fill each form section by section
- Common mistakes on each form
- Where to file

## 🏠 Affidavit of Support (I-864 or equivalent)
If applicable, guide to the financial sponsorship requirement:
- Who must file
- Income requirements
- Joint sponsor options
- Using assets to supplement income

## ⚠️ Common Rejection Reasons & Appeals
Top reasons ${destination} family reunification applications are denied:
- Insufficient financial documentation
- Relationship authenticity concerns
- Missing documentation
- Criminal record issues
- Health-related inadmissibility

## 📆 Step-by-Step Process
End-to-end timeline from filing to arrival:
1. Initial petition filing
2. Processing at USCIS/consulate
3. Medical exam scheduling
4. Interview preparation
5. Decision and travel

Format with clear markdown headers, bullet points, and emoji.`
        })
      });
      const data = await res.json();
      setOutput(data.output || 'No output generated.');
    } catch { setOutput('Error generating report. Please try again.'); }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <div className="text-5xl mb-3">👨‍👩‍👧‍👦</div>
          <h1 className="text-3xl font-bold text-amber-400 mb-2">AI Family Reunification Checklist</h1>
          <p className="text-gray-400">Complete application checklist for family reunification visas</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-gray-900/70 border border-gray-800 rounded-2xl p-6 space-y-5">
            <div>
              <label className="block text-sm text-gray-400 mb-1">Destination Country</label>
              <select value={destination} onChange={e => setDestination(e.target.value)}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-amber-500">
                <option value="">Select country...</option>
                {DESTINATIONS.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Family Relationship</label>
              <select value={relationship} onChange={e => setRelationship(e.target.value)}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-amber-500">
                <option value="">Select relationship...</option>
                {RELATIONSHIPS.map(r => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Petitioner Status (optional)</label>
              <input type="text" value={petitioner} onChange={e => setPetitioner(e.target.value)} placeholder="e.g., U.S. Citizen, Permanent Resident"
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500" />
            </div>
            <button onClick={generate} disabled={loading || !destination || !relationship}
              className="w-full bg-amber-600 hover:bg-amber-500 disabled:bg-gray-700 disabled:text-gray-500 text-white font-semibold py-3 rounded-xl transition-colors">
              {loading ? '⏳ Generating...' : '👨‍👩‍👧‍👦 Generate Application Checklist'}
            </button>
          </div>
          <div className="bg-gray-900/70 border border-gray-800 rounded-2xl p-6">
            <h2 className="text-lg font-semibold text-amber-300 mb-4">📄 Application Guide</h2>
            {loading && <div className="flex items-center justify-center h-64 text-gray-400"><div className="text-center"><div className="animate-spin text-3xl mb-3">⚙️</div><p>Generating your checklist...</p></div></div>}
            {!loading && !output && <div className="flex items-center justify-center h-64 text-gray-500"><p>Your checklist will appear here</p></div>}
            {output && <div className="prose prose-invert prose-sm max-w-none text-gray-200 whitespace-pre-wrap overflow-auto max-h-[600px]">{output}</div>}
          </div>
        </div>
      </div>
    </div>
  );
}
