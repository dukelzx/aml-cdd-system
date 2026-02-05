import { mockCases } from './data/mockData';
function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-slate-900 font-sans">
      
      {/* 1. Header Area */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <h1 className="text-2xl font-bold text-slate-800">
            AML Case Management
          </h1>
        </div>
      </header>

      {/* 2. Main Content Area */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          {/* Table Header */}
          <div className="px-6 py-4 border-b border-gray-100 bg-gray-50/50 flex justify-between items-center">
            <h2 className="font-semibold text-slate-700">Active Cases</h2>
            <span className="text-sm text-slate-500">Total: {mockCases.length}</span>
          </div>

          {/* Table Component */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-600">
              <thead className="bg-gray-50 text-slate-500 font-medium uppercase tracking-wider text-xs">
                <tr>
                  <th className="px-6 py-3">Case ID</th>
                  <th className="px-6 py-3">Company</th>
                  <th className="px-6 py-3">Risk Score</th>
                  <th className="px-6 py-3">Status</th>
                  <th className="px-6 py-3">Owners</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {mockCases.map((c) => (
                  <tr key={c.id} className="hover:bg-gray-50 transition-colors">
                    
                    {/* ID */}
                    <td className="px-6 py-4 font-mono text-xs text-slate-400">
                      {c.id}
                    </td>

                    {/* Company Name */}
                    <td className="px-6 py-4 font-medium text-slate-900">
                      {c.companyName}
                      <div className="text-xs text-slate-400 font-normal mt-0.5">
                        {c.registrationNumber}
                      </div>
                    </td>

                    {/* Risk Score (With Conditional Logic) */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <span className={`font-bold ${
                          c.riskScore >= 80 ? 'text-red-600' : 
                          c.riskScore >= 50 ? 'text-amber-600' : 
                          'text-emerald-600'
                        }`}>
                          {c.riskScore}
                        </span>
                        <span className="text-xs text-slate-400">/ 100</span>
                      </div>
                    </td>

                    {/* Status Badge */}
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                        c.status === 'New' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                        c.status === 'Rejected' ? 'bg-red-50 text-red-700 border-red-200' :
                        c.status === 'Completed' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                        'bg-gray-50 text-gray-700 border-gray-200'
                      }`}>
                        {c.status}
                      </span>
                    </td>

                    {/* Owners */}
                    <td className="px-6 py-4">
                      {c.owners.length > 0 ? (
                        c.owners.map(owner => (
                          <div key={owner.id} className="flex items-center gap-1.5 mb-1 last:mb-0">
                            <span>{owner.name}</span>
                            {owner.isPep && (
                              <span className="px-1.5 py-0.5 bg-red-100 text-red-600 text-[10px] font-bold rounded border border-red-200">
                                PEP
                              </span>
                            )}
                          </div>
                        ))
                      ) : (
                        <span className="text-slate-400 italic">No owners</span>
                      )}
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </main>
    </div>
  )
}

export default App