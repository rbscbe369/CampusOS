"use client";

import { useState, useEffect } from "react";
import { Cpu, Power, ThermometerSnowflake, LockOpen, Lock, Webcam, Zap, Activity } from "lucide-react";

export default function DigitalTwinPage() {
  const [hardware, setHardware] = useState<any[]>([]);
  const [pulse, setPulse] = useState(false);

  useEffect(() => {
    // Initial Load - Mock Data for the UI
    setHardware([
      { id: 'dev-1', type: 'HVAC', mac: '00:1A:2B:3C:4D:5E', status: 'ONLINE', temp: 22, location: 'Science Block - Lab 3' },
      { id: 'dev-2', type: 'SMART_LOCK', mac: '00:1A:2B:3C:4D:5F', status: 'ONLINE', locked: true, location: 'Server Room Alpha' },
      { id: 'dev-3', type: 'CCTV', mac: '00:1A:2B:3C:4D:60', status: 'ONLINE', stream: 'ACTIVE', location: 'Main Entrance' },
      { id: 'dev-4', type: 'RFID_TURNSTILE', mac: '00:1A:2B:3C:4D:61', status: 'OFFLINE', location: 'Library Gate' }
    ]);

    // Simulated Telemetry Polling
    const interval = setInterval(() => {
      setPulse(p => !p);
      setHardware(prev => prev.map(device => {
        if (device.type === 'HVAC' && device.status === 'ONLINE') {
          return { ...device, temp: device.temp + (Math.random() > 0.5 ? 0.5 : -0.5) };
        }
        return device;
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const sendCommand = async (mac: string, command: string, index: number) => {
    try {
      await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/iot/actuate/${mac}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ command })
      });
      // Update UI Optimistically
      const newHardware = [...hardware];
      if (newHardware[index].type === 'SMART_LOCK') {
        newHardware[index].locked = command === 'LOCK';
      }
      setHardware(newHardware);
    } catch(e) {
      // Mock Update
      const newHardware = [...hardware];
      if (newHardware[index].type === 'SMART_LOCK') {
        newHardware[index].locked = command === 'LOCK';
      }
      setHardware(newHardware);
    }
  };

  return (
    <div className="p-8 bg-[#0a0a0a] min-h-screen text-slate-300 font-sans selection:bg-cyan-500/30">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black text-white flex items-center gap-3 tracking-tight">
            <Cpu className="w-8 h-8 text-cyan-400" />
            Digital Twin Command Center
          </h1>
          <p className="text-slate-500 mt-2 font-medium flex items-center gap-2">
            <span className={`w-2 h-2 rounded-full ${pulse ? 'bg-cyan-400' : 'bg-slate-700'} transition-colors duration-500`}></span>
            Real-time IoT telemetry and physical campus actuation.
          </p>
        </div>
        <div className="flex gap-4">
          <button className="px-5 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 rounded-xl font-bold transition-all flex items-center gap-2">
            <Power className="w-4 h-4" /> Emergency Lockdown
          </button>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-6">
        {hardware.map((device, i) => (
          <div key={i} className="bg-[#111111] border border-[#222] p-6 rounded-3xl shadow-2xl relative overflow-hidden group">
            {/* Ambient Glow */}
            <div className={`absolute -top-10 -right-10 w-32 h-32 blur-3xl opacity-20 rounded-full ${device.status === 'ONLINE' ? 'bg-cyan-500' : 'bg-red-500'}`}></div>
            
            <div className="flex justify-between items-start mb-6 relative">
              <div className="flex items-center gap-3">
                <div className={`p-3 rounded-2xl ${device.status === 'ONLINE' ? 'bg-cyan-500/10 text-cyan-400' : 'bg-red-500/10 text-red-400'}`}>
                  {device.type === 'HVAC' && <ThermometerSnowflake className="w-6 h-6" />}
                  {device.type === 'SMART_LOCK' && (device.locked ? <Lock className="w-6 h-6" /> : <LockOpen className="w-6 h-6" />)}
                  {device.type === 'CCTV' && <Webcam className="w-6 h-6" />}
                  {device.type === 'RFID_TURNSTILE' && <Activity className="w-6 h-6" />}
                </div>
                <div>
                  <h3 className="font-bold text-white text-sm">{device.type.replace('_', ' ')}</h3>
                  <div className="text-xs text-slate-500 font-mono mt-0.5">{device.mac}</div>
                </div>
              </div>
              <div className={`text-[10px] font-black tracking-wider px-2 py-1 rounded-full ${device.status === 'ONLINE' ? 'bg-cyan-500/20 text-cyan-400' : 'bg-red-500/20 text-red-400'}`}>
                {device.status}
              </div>
            </div>

            <div className="mb-6 relative">
              <div className="text-xs text-slate-500 mb-1 uppercase tracking-wider font-bold">Location</div>
              <div className="font-medium text-slate-300">{device.location}</div>
            </div>

            <div className="h-16 flex items-end relative border-t border-[#222] pt-4 mt-4">
              {device.type === 'HVAC' && (
                <div className="w-full flex justify-between items-end">
                  <div>
                    <div className="text-xs text-slate-500 uppercase tracking-wider font-bold mb-1">Telemetry</div>
                    <div className="text-2xl font-black text-cyan-400 flex items-start gap-1">
                      {device.temp.toFixed(1)}<span className="text-sm mt-1 text-cyan-600">°C</span>
                    </div>
                  </div>
                  <button onClick={() => sendCommand(device.mac, 'RESET', i)} className="text-xs font-bold text-slate-400 bg-[#1a1a1a] hover:bg-[#222] px-3 py-1.5 rounded-lg transition-colors">
                    Reset
                  </button>
                </div>
              )}

              {device.type === 'SMART_LOCK' && (
                <div className="w-full flex justify-between items-end">
                   <div>
                    <div className="text-xs text-slate-500 uppercase tracking-wider font-bold mb-1">State</div>
                    <div className={`text-lg font-black ${device.locked ? 'text-amber-500' : 'text-emerald-500'}`}>
                      {device.locked ? 'SECURED' : 'UNLOCKED'}
                    </div>
                  </div>
                  <button 
                    onClick={() => sendCommand(device.mac, device.locked ? 'UNLOCK' : 'LOCK', i)} 
                    className="text-xs font-bold text-white bg-slate-800 hover:bg-slate-700 px-4 py-2 rounded-xl transition-colors flex items-center gap-2 shadow-lg"
                  >
                    <Zap className="w-3 h-3 text-amber-400" /> Actuate
                  </button>
                </div>
              )}

              {device.type === 'CCTV' && (
                <div className="w-full flex justify-between items-end">
                   <div>
                    <div className="text-xs text-slate-500 uppercase tracking-wider font-bold mb-1">Stream</div>
                    <div className="text-lg font-black text-emerald-400 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span> ACTIVE
                    </div>
                  </div>
                  <button className="text-xs font-bold text-slate-400 bg-[#1a1a1a] hover:bg-[#222] px-3 py-1.5 rounded-lg transition-colors">
                    View Feed
                  </button>
                </div>
              )}

              {device.type === 'RFID_TURNSTILE' && (
                <div className="w-full flex justify-between items-end">
                   <div>
                    <div className="text-xs text-slate-500 uppercase tracking-wider font-bold mb-1">Last Scan</div>
                    <div className="text-sm font-black text-slate-600">
                      N/A (Offline)
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
