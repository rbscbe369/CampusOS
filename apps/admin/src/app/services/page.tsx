"use client";

import { useState, useEffect } from "react";
import { Bus, Users, HeartPulse, Shield, MapPin, Activity, Calendar } from "lucide-react";

export default function CampusServicesPage() {
  const [activeTab, setActiveTab] = useState("TRANSPORT");
  const [vehicles, setVehicles] = useState<any[]>([]);
  const [visitors, setVisitors] = useState<any[]>([]);
  const [medical, setMedical] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      const vRes = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/campus-services/transport/vehicles`);
      const vData = await vRes.json();
      if(vData.success) setVehicles(vData.data);

      const visRes = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/campus-services/visitors`);
      const visData = await visRes.json();
      if(visData.success) setVisitors(visData.data);

      const mRes = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/campus-services/medical/records?institutionId=inst-123`);
      const mData = await mRes.json();
      if(mData.success) setMedical(mData.data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="p-8 max-w-7xl mx-auto h-[calc(100vh-80px)] flex flex-col">
      <div className="mb-8 shrink-0">
        <h1 className="text-3xl font-extrabold text-slate-900 flex items-center gap-3">
          <Shield className="w-8 h-8 text-slate-800" /> Enterprise Campus Services
        </h1>
        <p className="text-slate-500 mt-2">Manage physical campus operations: Transport Fleet, Security Gates, and Medical Center.</p>
      </div>

      <div className="flex gap-4 mb-6 border-b border-slate-200 pb-px shrink-0">
        <button 
          onClick={() => setActiveTab("TRANSPORT")}
          className={`pb-4 px-4 font-bold flex items-center gap-2 ${activeTab === 'TRANSPORT' ? 'text-amber-600 border-b-2 border-amber-600' : 'text-slate-500 hover:text-slate-700'}`}
        >
          <Bus className="w-4 h-4" /> Transport Fleet
        </button>
        <button 
          onClick={() => setActiveTab("VISITOR")}
          className={`pb-4 px-4 font-bold flex items-center gap-2 ${activeTab === 'VISITOR' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-slate-500 hover:text-slate-700'}`}
        >
          <Users className="w-4 h-4" /> Visitor Logs (Gate Pass)
        </button>
        <button 
          onClick={() => setActiveTab("MEDICAL")}
          className={`pb-4 px-4 font-bold flex items-center gap-2 ${activeTab === 'MEDICAL' ? 'text-rose-600 border-b-2 border-rose-600' : 'text-slate-500 hover:text-slate-700'}`}
        >
          <HeartPulse className="w-4 h-4" /> Medical Center
        </button>
      </div>

      <div className="flex-1 bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
        {activeTab === "TRANSPORT" && (
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
              <tr>
                <th className="px-6 py-4 font-semibold">Registration</th>
                <th className="px-6 py-4 font-semibold">Type & Capacity</th>
                <th className="px-6 py-4 font-semibold">Routes Assigned</th>
                <th className="px-6 py-4 font-semibold text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {vehicles.length === 0 && !loading && <tr><td colSpan={4} className="p-8 text-center text-slate-500">No vehicles registered.</td></tr>}
              {vehicles.map(v => (
                <tr key={v.id} className="hover:bg-slate-50">
                  <td className="px-6 py-4 font-bold font-mono text-slate-900 text-base">{v.registrationNo}</td>
                  <td className="px-6 py-4 text-slate-600">{v.vehicleType} (Capacity: {v.capacity})</td>
                  <td className="px-6 py-4">
                    {v.routes?.map((r: any) => (
                      <div key={r.id} className="flex items-center gap-1 text-xs font-bold text-amber-700 bg-amber-50 px-2 py-1 rounded inline-block mr-2">
                        <MapPin className="w-3 h-3" /> {r.routeName}
                      </div>
                    ))}
                    {(!v.routes || v.routes.length === 0) && <span className="text-slate-400 italic">Unassigned</span>}
                  </td>
                  <td className="px-6 py-4 text-right font-bold text-emerald-600">{v.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {activeTab === "VISITOR" && (
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
              <tr>
                <th className="px-6 py-4 font-semibold">Visitor ID</th>
                <th className="px-6 py-4 font-semibold">Purpose</th>
                <th className="px-6 py-4 font-semibold">Validity Window</th>
                <th className="px-6 py-4 font-semibold text-right">Gate Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {visitors.length === 0 && !loading && <tr><td colSpan={4} className="p-8 text-center text-slate-500">No active gate passes.</td></tr>}
              {visitors.map(v => (
                <tr key={v.id} className="hover:bg-slate-50">
                  <td className="px-6 py-4 font-bold text-slate-900">{v.entityId}</td>
                  <td className="px-6 py-4 text-slate-600">{v.purpose}</td>
                  <td className="px-6 py-4 text-slate-500 text-xs">
                    {new Date(v.validFrom).toLocaleTimeString()} - {new Date(v.validUntil).toLocaleTimeString()}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-xs font-bold">{v.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {activeTab === "MEDICAL" && (
          <div className="flex flex-col h-full">
            <div className="p-4 bg-rose-50 border-b border-rose-100 flex items-center justify-between">
              <p className="text-sm font-semibold text-rose-800 flex items-center gap-2">
                <Shield className="w-4 h-4" /> Confidential Medical Log. Access restricted to Health Services.
              </p>
              <button className="bg-rose-600 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-sm">
                + New Incident
              </button>
            </div>
            <div className="flex-1 overflow-y-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-white border-b border-slate-200 text-slate-600">
                  <tr>
                    <th className="px-6 py-4 font-semibold">Date</th>
                    <th className="px-6 py-4 font-semibold">Patient ID</th>
                    <th className="px-6 py-4 font-semibold">Diagnosis</th>
                    <th className="px-6 py-4 font-semibold text-right">Attending</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {medical.length === 0 && !loading && <tr><td colSpan={4} className="p-8 text-center text-slate-500">No medical records found.</td></tr>}
                  {medical.map(m => (
                    <tr key={m.id} className="hover:bg-slate-50">
                      <td className="px-6 py-4 text-slate-600 whitespace-nowrap">
                        <div className="flex items-center gap-2"><Calendar className="w-3.5 h-3.5" /> {new Date(m.incidentDate).toLocaleDateString()}</div>
                      </td>
                      <td className="px-6 py-4 font-bold text-slate-900">{m.entityId}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          {m.isEmergency && <span className="bg-rose-500 w-2 h-2 rounded-full" title="Emergency"></span>}
                          {m.diagnosis || 'Undisclosed'}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right text-slate-500 font-medium">Dr. {m.doctorName}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
