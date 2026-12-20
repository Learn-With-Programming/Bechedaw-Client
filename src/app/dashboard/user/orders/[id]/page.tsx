"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { DashboardShell, DashPage } from "@/components/dashboard/DashboardShell";
import { api } from "@/lib/api";
import { formatPrice, formatDate } from "@/lib/utils";
import { toast } from "sonner";

export default function UserOrderDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [review, setReview] = useState({ rating: 5, comment: "" });
  const [submitting, setSubmitting] = useState(false);

  const load = async () => {
    try { const res = await api.get('/orders/' + id); setOrder(res.data.data); } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };
  useEffect(() => { if (id) load(); }, [id]);

  const markDelivered = async () => {
    try { await api.patch('/orders/' + id + '/status', { status: 'delivered' }); toast.success('Order marked as delivered'); load(); }
    catch (e: any) { toast.error(e?.response?.data?.message || 'Failed'); }
  };

  const submitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try { await api.post('/reviews', { orderId: id, rating: Number(review.rating), comment: review.comment }); toast.success('Review submitted'); setReview({ rating: 5, comment: '' }); }
    catch (e: any) { toast.error(e?.response?.data?.message || 'Failed to submit review'); }
    finally { setSubmitting(false); }
  };

  const downloadReceipt = () => {
    if (!order) return;
    const text = 'BECHEDAW.COM - PAYMENT RECEIPT\n\nOrder ID: ' + order._id + '\nDate: ' + formatDate(order.createdAt) + '\nListing: ' + (order.listingId?.title || '-') + '\nAmount: ' + formatPrice(order.amount) + '\nPayment Status: ' + order.paymentStatus + '\nOrder Status: ' + order.status + '\nShipping Address: ' + order.shippingAddress + '\n\nThank you for shopping on Bechedaw.com.';
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = 'receipt-' + order._id + '.txt'; a.click(); URL.revokeObjectURL(url);
  };

  return (
    <DashboardShell role="user">
      <DashPage title="Order Details" subtitle={order ? 'Order #' + order._id.slice(-8) : 'Loading...'}>
        {loading ? <div className="card p-8 text-sm text-[#6a7a84]">Loading...</div> : !order ? <div className="card p-8">Order not found. <Link href="/dashboard/user/orders" className="text-brand-700 underline">Back</Link></div> : (
          <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
            <div className="space-y-6">
              <div className="card p-6">
                <h2 className="font-display text-lg font-semibold">Listing</h2>
                <div className="mt-4 flex gap-4">
                  <img src={order.listingId?.images?.[0] || 'https://images.unsplash.com/photo-1580910051074-3eb694886505?w=400&q=80'} alt="" className="h-24 w-24 rounded-xl object-cover bg-[#efeae2]" />
                  <div>
                    <p className="font-semibold">{order.listingId?.title}</p>
                    <p className="text-sm text-[#6a7a84] mt-1">{formatPrice(order.amount)}</p>
                    <p className="text-sm text-[#6a7a84]">Condition: {order.listingId?.condition}</p>
                    <p className="text-sm text-[#6a7a84]">Location: {order.listingId?.location}</p>
                  </div>
                </div>
              </div>

              <div className="card p-6">
                <h2 className="font-display text-lg font-semibold">Order timeline</h2>
                <div className="mt-4 space-y-3 text-sm">
                  {[
                    ['Order placed', true],
                    ['Payment confirmed', order.paymentStatus === 'paid'],
                    ['Shipped by seller', ['shipped', 'delivered'].includes(order.status)],
                    ['Delivered', order.status === 'delivered'],
                  ].map(([label, done]) => (
                    <div key={String(label)} className="flex items-center gap-3">
                      <span className={'h-2.5 w-2.5 rounded-full ' + (done ? 'bg-brand-600' : 'bg-[#d8d3ca]')} />
                      <span className={done ? 'text-ink' : 'text-[#8a959d]'}>{label as string}</span>
                    </div>
                  ))}
                </div>
              </div>

              {order.status === 'delivered' && (
                <div className="card p-6">
                  <h2 className="font-display text-lg font-semibold">Leave a review</h2>
                  <p className="mt-1 text-sm text-[#6a7a84]">Share your experience. Reviews can only be submitted once per delivered order.</p>
                  <form onSubmit={submitReview} className="mt-4 space-y-4">
                    <div>
                      <label className="label">Rating</label>
                      <select className="input max-w-[160px]" value={review.rating} onChange={(e) => setReview({ ...review, rating: Number(e.target.value) })}>
                        {[5,4,3,2,1].map(n => <option key={n} value={n}>{n} star{n>1?'s':''}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="label">Comment</label>
                      <textarea className="input min-h-[100px]" value={review.comment} onChange={(e) => setReview({ ...review, comment: e.target.value })} required minLength={3} placeholder="How was the product and seller?" />
                    </div>
                    <button disabled={submitting} className="btn-primary">{submitting ? 'Submitting...' : 'Submit Review'}</button>
                  </form>
                </div>
              )}
            </div>

            <div className="space-y-6">
              <div className="card p-6">
                <h2 className="font-display text-lg font-semibold">Summary</h2>
                <dl className="mt-4 space-y-3 text-sm">
                  <div className="flex justify-between gap-4"><dt className="text-[#6a7a84]">Order status</dt><dd className="font-medium capitalize">{order.status}</dd></div>
                  <div className="flex justify-between gap-4"><dt className="text-[#6a7a84]">Payment</dt><dd className="font-medium capitalize">{order.paymentStatus}</dd></div>
                  <div className="flex justify-between gap-4"><dt className="text-[#6a7a84]">Amount</dt><dd className="font-medium">{formatPrice(order.amount)}</dd></div>
                  <div className="flex justify-between gap-4"><dt className="text-[#6a7a84]">Date</dt><dd className="font-medium">{formatDate(order.createdAt)}</dd></div>
                </dl>
                <div className="mt-5 border-t border-[#efece7] pt-4">
                  <p className="text-sm text-[#6a7a84]">Seller</p>
                  <p className="font-medium">{order.sellerId?.name}</p>
                  <p className="text-sm text-[#6a7a84]">{order.sellerId?.businessName || ''}</p>
                </div>
                <div className="mt-4">
                  <p className="text-sm text-[#6a7a84]">Shipping address</p>
                  <p className="text-sm mt-1">{order.shippingAddress}</p>
                </div>
                <div className="mt-5 flex flex-col gap-2">
                  {order.status === 'shipped' && <button onClick={markDelivered} className="btn-primary w-full">Mark as Delivered</button>}
                  {order.paymentStatus === 'paid' && <button onClick={downloadReceipt} className="btn-outline w-full">Download Receipt</button>}
                </div>
              </div>
            </div>
          </div>
        )}
      </DashPage>
    </DashboardShell>
  );
}
