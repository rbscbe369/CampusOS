"use client";

import { useState, useEffect } from "react";
import { Search, ShieldCheck, GraduationCap, Award, Fingerprint, ExternalLink, Calendar, MapPin } from "lucide-react";

export default function StudentPassportPage() {
  const [passports, setPassports] = useState<any[]>([]);
  const [selectedPassport, setSelectedPassport] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const fetchPassports = () => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/passports`)
      .then(res => res.json())
      .then(data => {
        setPassports(Array.isArray(data) ? data : []);
        setLoading(false);
      }).catch(() => setLoading(false));
  };

  useEffect(() => {
    fetchPassports();
  }, []);

  const openPassport = async (id: string) => {
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/passports/${id}`);
      const data = await res.json();
      setSelectedPassport(data);
    } catch (e) {
      console.error(e);
    }
  };

  // Mocking add cert for demo
  const mockAddCert = async () => {
    if(!selectedPassport) return;
    await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/passports/${selectedPassport.id}/certificates`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        certificateName: "AWS Certified Cloud Practitioner",
        issueDate: new Date().toISOString(),
        providerId: "prov-aws",
        credentialUrl: "https://aws.amazon.com/verify/123"
      })
    });
    openPassport(selectedPassport.id);
  };

  return (
    <div className="p-8 max-w-7xl mx-auto flex gap-8 h-[calc(100vh-80px)]">
      {/* Directory Sidebar */}
      <div className="w-1/3 flex flex-col bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-6 bg-slate-50 border-b border-slate-200">
          <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2 mb-4">
            <Fingerprint className="w-6 h-6 text-indigo-600" /> Global Directory
          </h2>
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input 
              type="text" 
              placeholder="Search DIG-COS ID..." 
              className="w-full bg-white border border-slate-300 pl-9 pr-4 py-2 rounded-xl text-sm outline-none focus:border-indigo-500 transition-colors"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          {passports.filter(p => p.globalStudentId.includes(search.toUpperCase())).map(p => (
            <button 
              key={p.id}
              onClick={() => openPassport(p.id)}
              className={`w-full text-left p-4 rounded-xl border transition-all ${
                selectedPassport?.id === p.id 
                ? 'bg-indigo-50 border-indigo-200 shadow-sm' 
                : 'bg-white border-slate-100 hover:border-slate-300'
              }`}
            >
              <div className="font-bold text-slate-900">{p.firstName} {p.lastName}</div>
              <div className="text-xs font-mono text-slate-500 mt-1 flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-emerald-500" /> {p.globalStudentId}
              </div>
            </button>
          ))}
          {passports.length === 0 && !loading && (
            <div className="text-center p-6 text-slate-400 text-sm">No passports minted yet.</div>
          )}
        </div>
      </div>

      {/* Passport Viewer */}
      <div className="w-2/3">
        {selectedPassport ? (
          <div className="bg-white rounded-3xl shadow-lg border border-slate-200 overflow-hidden h-full flex flex-col">
            {/* Passport Header (Wallet Style) */}
            <div className="bg-gradient-to-br from-indigo-900 to-slate-900 p-8 text-white shrink-0 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-10">
                <Fingerprint className="w-48 h-48" />
              </div>
              <div className="flex justify-between items-start relative z-10">
                <div>
                  <div className="text-indigo-200 text-sm font-bold uppercase tracking-widest mb-1">Global Student Passport</div>
                  <h1 className="text-4xl font-extrabold">{selectedPassport.firstName} {selectedPassport.lastName}</h1>
                  <div className="mt-4 flex gap-6">
                    <div className="flex items-center gap-2 text-sm text-slate-300">
                      <Calendar className="w-4 h-4" /> {new Date(selectedPassport.dateOfBirth).toLocaleDateString()}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-slate-300">
                      <MapPin className="w-4 h-4" /> Status: {selectedPassport.currentStatus}
                    </div>
                  </div>
                </div>
                <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl flex flex-col items-center justify-center">
                  <ShieldCheck className="w-8 h-8 text-emerald-400 mb-2" />
                  <span className="font-mono text-sm font-bold">{selectedPassport.globalStudentId}</span>
                </div>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-8 space-y-8 bg-slate-50">
              
              {/* Digital Certificates Bank */}
              <section>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                    <Award className="w-5 h-5 text-amber-500" /> Verified Certifications Bank
                  </h3>
                  <button onClick={mockAddCert} className="text-sm font-bold text-indigo-600 hover:text-indigo-800 bg-indigo-50 px-3 py-1.5 rounded-lg">
                    + Mint Test Certificate
                  </button>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  {selectedPassport.digitalCertificates?.length === 0 && (
                    <div className="col-span-2 p-6 border-2 border-dashed border-slate-200 rounded-xl text-center text-slate-400 text-sm">
                      No digital certificates minted yet.
                    </div>
                  )}
                  {selectedPassport.digitalCertificates?.map((cert: any) => (
                    <div key={cert.id} className="bg-white border border-slate-200 p-5 rounded-2xl shadow-sm relative overflow-hidden group">
                      <div className="absolute top-0 right-0 w-2 h-full bg-amber-400"></div>
                      <div className="font-bold text-slate-900 pr-4">{cert.certificateName}</div>
                      <div className="text-xs text-slate-500 mt-2">Issued: {new Date(cert.issueDate).toLocaleDateString()}</div>
                      {cert.credentialUrl && (
                        <a href={cert.credentialUrl} target="_blank" className="mt-4 flex items-center gap-1 text-xs font-bold text-indigo-600 hover:underline">
                          Verify Credential <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </section>

              {/* Immutable Academic Ledger */}
              <section>
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2 mb-4">
                  <GraduationCap className="w-5 h-5 text-indigo-600" /> Immutable Academic Ledger
                </h3>
                
                <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                      <tr>
                        <th className="px-6 py-4 font-semibold">Term</th>
                        <th className="px-6 py-4 font-semibold">Subject</th>
                        <th className="px-6 py-4 font-semibold text-right">Grade</th>
                        <th className="px-6 py-4 font-semibold text-center">Verification</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {selectedPassport.historicalRecords?.length === 0 && (
                        <tr><td colSpan={4} className="p-8 text-center text-slate-400">Ledger is empty. No terms completed yet.</td></tr>
                      )}
                      {selectedPassport.historicalRecords?.map((rec: any) => (
                        <tr key={rec.id}>
                          <td className="px-6 py-4 font-medium text-slate-900">{rec.academicYear} {rec.term}</td>
                          <td className="px-6 py-4 text-slate-600">{rec.subjectName} ({rec.subjectCode})</td>
                          <td className="px-6 py-4 text-right font-bold text-slate-900">{rec.grade || 'N/A'}</td>
                          <td className="px-6 py-4 text-center">
                            <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider">
                              <ShieldCheck className="w-3 h-3" /> Immutable
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="text-xs text-slate-500 mt-3 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-slate-400" /> Grades written to the Global Ledger cannot be altered or deleted.
                </p>
              </section>

            </div>
          </div>
        ) : (
          <div className="bg-slate-50 rounded-3xl border border-slate-200 border-dashed h-full flex flex-col items-center justify-center text-slate-400">
            <Fingerprint className="w-16 h-16 mb-4 text-slate-300" />
            <p>Select a student from the directory to view their Global Passport.</p>
          </div>
        )}
      </div>
    </div>
  );
}
