"use client";
import { useEffect, useState } from 'react';
import { DashboardShell, DashPage } from '@/components/dashboard/DashboardShell';
import { StatCard } from '@/components/ui/primitives';
import { api } from '@/lib/api';
import { formatPrice } from '@/lib/utils';
import { Users, Store, Package, ShoppingBag, DollarSign, Clock } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, PieChart, Pie, Cell } from 'recharts';

const COLORS = ['#267f61','#58bc95','#f0b45c','#d96c5c','#7aa6d8'];

export default function AdminOverview() {
  const [overview, setOverview] = useState<any>(null);
  const [monthly, setMonthly] = useState<any[]>([]);
  const [statusDist, setStatusDist] = useState<any[]>([]);
  const [popular, setPopular] = useState<any[]>([]);
  useEffect(() => {
    api.get('/admin/stats/overview').then(r=>setOverview(r.data.data)).catch(()=>{});
    api.get('/admin/stats/monthly-orders').then(r=>setMonthly((r.data.data||[]).map((m:any)=>({ name: m.month + '/' + m.y, orders: m.orders, revenue: m.revenue })))).catch(()=>{});
    api.get('/admin/stats/listing-status').then(r=>setStatusDist(r.data.data||[])).catch(()=>{});
    api.get('/admin/stats/popular-categories').then(r=>setPopular(r.data.data||[])).catch(()=>{});
  }, []);
  const o = overview || {};
  return (
    <DashboardShell role="admin">
      <DashPage title="Admin Overview" subtitle="Platform-wide statistics and trends.">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <StatCard label="Total Users" value={o.totalUsers ?? '...'} icon={<Users className='h-5 w-5'/>} />
          <StatCard label="Total Sellers (Pending)" value={o.totalSellers != null ? o.totalSellers + ' (' + (o.pendingSellers||0) + ' pending)' : '...'} icon={<Store className='h-5 w-5'/>} />
          <StatCard label="Listings (Active/Pending/Sold)" value={o.totalListings != null ? (o.activeListings||0) + ' / ' + (o.pendingListings||0) + ' / ' + (o.soldListings||0) : '...'} icon={<Package className='h-5 w-5'/>} />
          <StatCard label="Total Orders" value={o.totalOrders ?? '...'} icon={<ShoppingBag className='h-5 w-5'/>} />
          <StatCard label="Total Revenue" value={o.totalRevenue != null ? formatPrice(o.totalRevenue) : '...'} icon={<DollarSign className='h-5 w-5'/>} />
          <StatCard label="Total Listings" value={o.totalListings ?? '...'} icon={<Clock className='h-5 w-5'/>} />
        </div>
        <div className="mt-8 grid gap-6 xl:grid-cols-2">
          <div className="card p-5">
            <h2 className="font-display text-lg font-semibold mb-4">Monthly Orders & Revenue</h2>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthly.length?monthly:[{name:'No data',orders:0,revenue:0}]}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ece7df" />
                  <XAxis dataKey="name" tick={{fontSize:12}} /><YAxis tick={{fontSize:12}} /><Tooltip />
                  <Bar dataKey="orders" fill="#267f61" radius={[4,4,0,0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="card p-5">
            <h2 className="font-display text-lg font-semibold mb-4">Listing Status Distribution</h2>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={statusDist.length?statusDist:[{status:'none',count:1}]} dataKey="count" nameKey="status" outerRadius={100} label>
                    {(statusDist.length?statusDist:[{status:'none',count:1}]).map((_,i)=><Cell key={i} fill={COLORS[i%COLORS.length]} />)}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
        <div className="mt-6 card p-5">
          <h2 className="font-display text-lg font-semibold mb-4">Most Popular Categories</h2>
          <div className="space-y-3">
            {popular.length===0 ? <p className="text-sm text-[#6a7a84]">No data yet.</p> : popular.map((c:any)=> (
              <div key={c.categoryId||c.name} className="flex items-center justify-between gap-4"><span className="text-sm">{c.name||'Unknown'}</span><span className="text-sm font-medium text-brand-800">{c.listings} listings</span></div>
            ))}
          </div>
        </div>
      </DashPage>
    </DashboardShell>
  );
}
