"use client";

import { useState, useEffect } from "react";
import { Package, Truck, AlertTriangle, CheckCircle, TrendingDown, Layers, Box } from "lucide-react";

export default function CampusOperationsPage() {
  const [activeTab, setActiveTab] = useState("INVENTORY");
  const [inventory, setInventory] = useState<any[]>([]);
  const [purchaseOrders, setPurchaseOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      const invRes = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/operations/inventory?institutionId=inst-123`);
      const invData = await invRes.json();
      if(invData.success) setInventory(invData.data);

      const poRes = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/operations/procurement/po?institutionId=inst-123`);
      const poData = await poRes.json();
      if(poData.success) setPurchaseOrders(poData.data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const markDelivered = async (id: string) => {
    await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/operations/procurement/po/${id}/deliver`, { method: "PATCH" });
    fetchData(); // Refresh UI
  };

  const lowStockItems = inventory.filter(i => i.quantity <= i.reorderLevel);

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-slate-900 flex items-center gap-3">
          <Layers className="w-8 h-8 text-indigo-600" /> Campus Operations & Procurement
        </h1>
        <p className="text-slate-500 mt-2">Manage supply chain, restock inventory, and track serialized assets.</p>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-rose-100 flex items-center justify-center text-rose-600">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold text-slate-900">{lowStockItems.length}</div>
            <div className="text-slate-500 text-sm font-medium">Low Stock Alerts</div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center text-amber-600">
            <Truck className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold text-slate-900">{purchaseOrders.filter(p => p.status === 'PENDING').length}</div>
            <div className="text-slate-500 text-sm font-medium">Pending Deliveries</div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600">
            <Box className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold text-slate-900">{inventory.length}</div>
            <div className="text-slate-500 text-sm font-medium">Total SKU Catalogs</div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-4 mb-6 border-b border-slate-200 pb-px">
        <button 
          onClick={() => setActiveTab("INVENTORY")}
          className={`pb-4 px-2 font-bold text-sm ${activeTab === 'INVENTORY' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-slate-500 hover:text-slate-700'}`}
        >
          Inventory Stock
        </button>
        <button 
          onClick={() => setActiveTab("PO")}
          className={`pb-4 px-2 font-bold text-sm ${activeTab === 'PO' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-slate-500 hover:text-slate-700'}`}
        >
          Purchase Orders
        </button>
      </div>

      {/* Content */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        {activeTab === "INVENTORY" && (
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
              <tr>
                <th className="px-6 py-4 font-semibold">SKU / Item</th>
                <th className="px-6 py-4 font-semibold">Category</th>
                <th className="px-6 py-4 font-semibold text-right">In Stock</th>
                <th className="px-6 py-4 font-semibold text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {inventory.length === 0 && !loading && <tr><td colSpan={4} className="p-8 text-center text-slate-500">No inventory found</td></tr>}
              {inventory.map(item => (
                <tr key={item.id} className="hover:bg-slate-50">
                  <td className="px-6 py-4">
                    <div className="font-bold text-slate-900">{item.name}</div>
                    <div className="text-slate-400 text-xs font-mono">{item.sku}</div>
                  </td>
                  <td className="px-6 py-4 text-slate-500">{item.category}</td>
                  <td className="px-6 py-4 text-right font-bold text-slate-700">{item.quantity}</td>
                  <td className="px-6 py-4 text-right">
                    {item.quantity <= item.reorderLevel ? (
                      <span className="inline-flex items-center gap-1 bg-rose-100 text-rose-700 px-3 py-1 rounded-full text-xs font-bold">
                        <TrendingDown className="w-3 h-3" /> RESTOCK NEEDED
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-bold">
                        <CheckCircle className="w-3 h-3" /> HEALTHY
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {activeTab === "PO" && (
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
              <tr>
                <th className="px-6 py-4 font-semibold">Order ID</th>
                <th className="px-6 py-4 font-semibold">Item & Qty</th>
                <th className="px-6 py-4 font-semibold text-right">Total Amount</th>
                <th className="px-6 py-4 font-semibold text-center">Status</th>
                <th className="px-6 py-4 font-semibold text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {purchaseOrders.length === 0 && !loading && <tr><td colSpan={5} className="p-8 text-center text-slate-500">No purchase orders found</td></tr>}
              {purchaseOrders.map(po => (
                <tr key={po.id} className="hover:bg-slate-50">
                  <td className="px-6 py-4 font-mono text-xs text-slate-500">{po.id.split('-')[0].toUpperCase()}</td>
                  <td className="px-6 py-4">
                    <div className="font-bold text-slate-900">{po.item?.name || 'Unknown Item'}</div>
                    <div className="text-slate-500 text-xs">Qty: {po.quantity}</div>
                  </td>
                  <td className="px-6 py-4 text-right font-bold text-slate-900">₹{po.totalAmount.toLocaleString()}</td>
                  <td className="px-6 py-4 text-center">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                      po.status === 'DELIVERED' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                    }`}>
                      {po.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    {po.status === 'PENDING' ? (
                      <button 
                        onClick={() => markDelivered(po.id)}
                        className="bg-slate-900 hover:bg-slate-800 text-white px-3 py-1.5 rounded text-xs font-bold shadow-sm"
                      >
                        Mark Delivered
                      </button>
                    ) : (
                      <span className="text-slate-400 text-xs italic">Completed</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
