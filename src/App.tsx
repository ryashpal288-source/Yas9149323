/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">FinTech AI Shield & Assistant</h1>
        <p className="text-gray-600">Mastercard-inspired AI ecosystem prototype</p>
      </header>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <section className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h2 className="text-xl font-semibold mb-4">The Shield (Fraud Detection)</h2>
          <div className="h-40 flex items-center justify-center bg-gray-100 rounded-lg text-gray-500">
            [Transaction Monitor Dashboard]
          </div>
        </section>
        
        <section className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h2 className="text-xl font-semibold mb-4">The Muse (GenAI Assistant)</h2>
          <div className="h-40 flex items-center justify-center bg-gray-100 rounded-lg text-gray-500">
            [Chat Interface]
          </div>
        </section>
      </div>
    </div>
  );
}
