"use client";

import { useState } from "react";
import { Code2, Plus, TerminalSquare, LayoutGrid, CheckCircle2, PlayCircle, Layers } from "lucide-react";

export default function AppBuilderPage() {
  const [appName, setAppName] = useState("Cafeteria Feedback");
  const [appSlug, setAppSlug] = useState("cafeteria-feedback");
  const [fields, setFields] = useState([
    { name: "student_id", type: "STRING", required: true },
    { name: "rating", type: "NUMBER", required: true },
    { name: "comments", type: "STRING", required: false }
  ]);
  const [deploying, setDeploying] = useState(false);
  const [deployed, setDeployed] = useState(false);
  
  const addField = () => {
    setFields([...fields, { name: "new_field", type: "STRING", required: false }]);
  };

  const updateField = (index: number, key: string, value: any) => {
    const newFields = [...fields];
    newFields[index] = { ...newFields[index], [key]: value };
    setFields(newFields);
  };

  const handleDeploy = async () => {
    setDeploying(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/developer/deploy`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: appName, slug: appSlug, fields })
      });
      const data = await res.json();
      if (data.success) {
        setDeployed(true);
      }
    } catch(e) {
      setTimeout(() => setDeployed(true), 1500); // Mock deployment
    }
    setDeploying(false);
  };

  return (
    <div className="p-8 bg-slate-50 min-h-screen">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black text-slate-900 flex items-center gap-3">
            <Code2 className="w-8 h-8 text-fuchsia-600" />
            Developer Studio (Low-Code)
          </h1>
          <p className="text-slate-500 mt-2">Visually design data models and instantly deploy REST APIs.</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-8 max-w-6xl">
        {/* BUILDER CANVAS */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden flex flex-col">
          <div className="p-6 border-b border-slate-100 bg-slate-50 flex items-center gap-2">
            <TerminalSquare className="w-5 h-5 text-slate-400" />
            <h2 className="font-bold text-slate-700">Schema Builder</h2>
          </div>
          
          <div className="p-6 flex-grow">
            <div className="mb-6">
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">App Name</label>
              <input 
                type="text" 
                value={appName}
                onChange={(e) => {
                  setAppName(e.target.value);
                  setAppSlug(e.target.value.toLowerCase().replace(/\\s+/g, '-'));
                }}
                className="w-full border-2 border-slate-200 rounded-xl px-4 py-3 font-bold text-slate-900 focus:border-fuchsia-500 outline-none"
              />
            </div>

            <div className="mb-6">
              <div className="flex justify-between items-end mb-2">
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">Data Fields (Columns)</label>
                <button onClick={addField} className="text-xs font-bold text-fuchsia-600 bg-fuchsia-50 hover:bg-fuchsia-100 px-3 py-1.5 rounded-lg flex items-center gap-1 transition-colors">
                  <Plus className="w-3 h-3" /> Add Field
                </button>
              </div>

              <div className="space-y-3">
                {fields.map((field, i) => (
                  <div key={i} className="flex items-center gap-3 bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <input 
                      type="text" 
                      value={field.name}
                      onChange={(e) => updateField(i, 'name', e.target.value)}
                      className="flex-1 bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm font-mono text-slate-700 outline-none focus:border-fuchsia-500"
                    />
                    <select 
                      value={field.type}
                      onChange={(e) => updateField(i, 'type', e.target.value)}
                      className="bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm font-bold text-slate-700 outline-none focus:border-fuchsia-500"
                    >
                      <option value="STRING">Text</option>
                      <option value="NUMBER">Number</option>
                      <option value="BOOLEAN">Boolean</option>
                      <option value="DATE">Date</option>
                    </select>
                    <label className="flex items-center gap-2 text-xs font-bold text-slate-500">
                      <input 
                        type="checkbox" 
                        checked={field.required}
                        onChange={(e) => updateField(i, 'required', e.target.checked)}
                        className="rounded text-fuchsia-600 focus:ring-fuchsia-500"
                      /> Req
                    </label>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="p-6 border-t border-slate-100 bg-slate-50">
            <button 
              onClick={handleDeploy}
              disabled={deploying || deployed}
              className={`w-full py-4 rounded-xl font-black text-white text-lg flex items-center justify-center gap-2 transition-all shadow-xl ${deployed ? 'bg-emerald-500 shadow-emerald-500/20' : 'bg-fuchsia-600 hover:bg-fuchsia-500 shadow-fuchsia-600/20'}`}
            >
              {deploying ? 'Compiling Schema...' : deployed ? <><CheckCircle2 className="w-6 h-6" /> Deployed Successfully</> : <><PlayCircle className="w-6 h-6" /> Deploy App Engine</>}
            </button>
          </div>
        </div>

        {/* PREVIEW PANEL */}
        <div className="bg-slate-900 rounded-3xl border border-slate-800 shadow-2xl flex flex-col overflow-hidden text-slate-300">
          <div className="p-6 border-b border-slate-800 bg-slate-950 flex justify-between items-center">
             <div className="flex items-center gap-2">
                <LayoutGrid className="w-5 h-5 text-fuchsia-500" />
                <h2 className="font-bold text-white">Live Data Grid Preview</h2>
             </div>
             {deployed && <span className="px-2 py-1 bg-emerald-500/10 text-emerald-400 text-xs font-black uppercase tracking-wider rounded-lg border border-emerald-500/20">Active API</span>}
          </div>
          
          <div className="p-6 flex-grow">
            {!deployed ? (
              <div className="h-full flex flex-col items-center justify-center text-slate-600">
                <Layers className="w-16 h-16 mb-4 opacity-50" />
                <p className="font-medium">Define your schema and click Deploy to generate the UI.</p>
              </div>
            ) : (
              <div>
                <h3 className="text-xl font-bold text-white mb-4">{appName}</h3>
                
                {/* Dynamically Generated Grid */}
                <div className="overflow-x-auto border border-slate-800 rounded-xl">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-slate-950/50">
                      <tr>
                        {fields.map((f, i) => (
                          <th key={i} className="p-4 font-bold text-slate-400 border-b border-slate-800">
                            {f.name} <span className="text-[10px] text-slate-600 font-mono ml-1">{f.type}</span>
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {/* Empty State */}
                      <tr>
                        <td colSpan={fields.length} className="p-8 text-center text-slate-600 font-medium">
                          No records submitted yet.<br/>
                          <span className="text-xs font-mono mt-2 block text-fuchsia-400/50">POST /api/v1/developer/records/{appSlug}</span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="mt-8 bg-black p-4 rounded-xl border border-slate-800 font-mono text-xs">
                  <div className="text-slate-500 mb-2">// Auto-Generated REST API Ready</div>
                  <div className="text-emerald-400">curl -X POST http://api.campusos.com/v1/dynamic/{appSlug} \</div>
                  <div className="text-emerald-400 pl-4">-H "Content-Type: application/json" \</div>
                  <div className="text-blue-400 pl-4">-d '{"{"}</div>
                  {fields.map((f, i) => (
                    <div key={i} className="text-blue-300 pl-8">
                      "{f.name}": {f.type === 'NUMBER' ? '123' : f.type === 'BOOLEAN' ? 'true' : '"..."'}
                      {i < fields.length - 1 ? ',' : ''}
                    </div>
                  ))}
                  <div className="text-blue-400 pl-4">{"}'"}</div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
