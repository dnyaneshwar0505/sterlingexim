'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import {
  FileText,
  Search,
  Filter,
  Download,
  Mail,
  Phone,
  MessageSquare,
  CheckCircle,
  Clock,
  Trash2,
  Eye,
  RefreshCw,
  ArrowLeft,
  Building2,
  Globe,
  Package,
  Layers,
  ChevronDown,
} from 'lucide-react';
import AdminGuard from '@/components/admin/AdminGuard';
import { EnquiryRecord } from '@/types';
import {
  getEnquiries,
  updateEnquiryStatus,
  deleteEnquiry,
  resetEnquiriesToDefault,
} from '@/utils/enquiryStore';

export default function AdminEnquiriesPage() {
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [selectedEnquiry, setSelectedEnquiry] = useState<EnquiryRecord | null>(null);
  const [isClient, setIsClient] = useState(false);

  const loadData = () => {
    setEnquiries(getEnquiries());
  };

  useEffect(() => {
    setIsClient(true);
    loadData();

    const handleStorageUpdate = () => {
      loadData();
    };

    window.addEventListener('storage', handleStorageUpdate);
    window.addEventListener('enquiries_updated', handleStorageUpdate);

    return () => {
      window.removeEventListener('storage', handleStorageUpdate);
      window.removeEventListener('enquiries_updated', handleStorageUpdate);
    };
  }, []);

  const filteredEnquiries = useMemo(() => {
    return enquiries.filter((item) => {
      const matchesStatus =
        statusFilter === 'ALL' || item.status === statusFilter;
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        !q ||
        item.fullName.toLowerCase().includes(q) ||
        item.companyName.toLowerCase().includes(q) ||
        item.email.toLowerCase().includes(q) ||
        item.referenceId.toLowerCase().includes(q) ||
        (item.country && item.country.toLowerCase().includes(q));

      return matchesStatus && matchesSearch;
    });
  }, [enquiries, statusFilter, searchQuery]);

  const handleStatusChange = (
    refId: string,
    newStatus: EnquiryRecord['status']
  ) => {
    updateEnquiryStatus(refId, newStatus);
    loadData();
    if (selectedEnquiry && selectedEnquiry.referenceId === refId) {
      setSelectedEnquiry({ ...selectedEnquiry, status: newStatus });
    }
  };

  const handleDelete = (refId: string) => {
    if (confirm('Permanently remove this quotation enquiry record?')) {
      deleteEnquiry(refId);
      loadData();
      if (selectedEnquiry && selectedEnquiry.referenceId === refId) {
        setSelectedEnquiry(null);
      }
    }
  };

  const handleExportCSV = () => {
    if (enquiries.length === 0) return;

    const headers = [
      'Reference ID',
      'Received At',
      'Status',
      'Full Name',
      'Company Name',
      'Email',
      'Phone',
      'Country',
      'Buyer Type',
      'Product of Interest',
      'Est. Quantity',
      'Target Specifications',
      'Incoterm',
      'Destination Port',
      'Message',
    ];

    const rows = enquiries.map((e) => [
      `"${e.referenceId}"`,
      `"${e.receivedAt}"`,
      `"${e.status}"`,
      `"${e.fullName.replace(/"/g, '""')}"`,
      `"${e.companyName.replace(/"/g, '""')}"`,
      `"${e.email}"`,
      `"${e.phone || ''}"`,
      `"${e.country || ''}"`,
      `"${e.buyerType}"`,
      `"${e.productOfInterest.replace(/"/g, '""')}"`,
      `"${e.estimatedQuantity}"`,
      `"${(e.preferredSpecifications || '').replace(/"/g, '""')}"`,
      `"${e.incoterm || ''}"`,
      `"${e.destinationPort || ''}"`,
      `"${(e.message || '').replace(/"/g, '""')}"`,
    ]);

    const csvContent =
      'data:text/csv;charset=utf-8,' +
      [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute(
      'download',
      `sterling_exim_enquiries_${new Date().toISOString().slice(0, 10)}.csv`
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (!isClient) return null;

  return (
    <AdminGuard>
      <div className="space-y-6">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#232423]">
          <div>
            <span className="text-xs uppercase tracking-[0.2em] text-[#A88B68] font-bold block mb-1">
              Commercial Communications Desk
            </span>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Commercial Inquiries & Quotation Leads
            </h1>
            <p className="text-xs text-[#B7AA98] mt-1">
              Submissions captured across RFQ baskets, direct product detail forms, and contact desk.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleExportCSV}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 hover:bg-white/10 rounded-sm text-xs font-semibold text-[#D8C8B2] transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-[#A88B68]" />
              <span>Export CSV</span>
            </button>
            <button
              onClick={() => {
                if (confirm('Reset inquiries to initial verified demo records?')) {
                  resetEnquiriesToDefault();
                  loadData();
                }
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 bg-transparent hover:bg-white/5 border border-[#2C2E2C] rounded-sm text-xs text-[#8E7F6C] transition-colors"
              title="Reset records"
            >
              <RefreshCw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-[#161716] p-4 rounded-sm border border-[#2C2E2C]">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-[#8E7F6C] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search reference, buyer, company, country..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 bg-[#0F100F] border border-[#333633] rounded-sm text-xs text-white focus:outline-none focus:border-[#A88B68]"
            />
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <Filter className="w-3.5 h-3.5 text-[#A88B68]" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-[#0F100F] border border-[#333633] rounded-sm text-xs text-white px-2.5 py-1.5 focus:outline-none focus:border-[#A88B68]"
            >
              <option value="ALL">All Statuses ({enquiries.length})</option>
              <option value="NEW_UNASSIGNED">New / Unassigned</option>
              <option value="QUOTED">Quotation Sent</option>
              <option value="SAMPLE_DISPATCHED">Sample Dispatched</option>
              <option value="CLOSED">Closed / Fulfilled</option>
            </select>
          </div>
        </div>

        {/* Table / List */}
        <div className="bg-[#161716] border border-[#2C2E2C] rounded-sm overflow-hidden">
          {filteredEnquiries.length === 0 ? (
            <div className="p-12 text-center text-xs text-[#8E7F6C]">
              No inquiry records match the current search or status filter.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#121312] border-b border-[#2C2E2C] text-[#8E7F6C] uppercase tracking-wider text-[10px]">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Ref ID</th>
                    <th className="px-4 py-3 font-semibold">Buyer & Company</th>
                    <th className="px-4 py-3 font-semibold">Product & Volume</th>
                    <th className="px-4 py-3 font-semibold">Status</th>
                    <th className="px-4 py-3 font-semibold">Date</th>
                    <th className="px-4 py-3 font-semibold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#232423]">
                  {filteredEnquiries.map((enq) => (
                    <tr key={enq.referenceId} className="hover:bg-white/[0.02] transition-colors">
                      <td className="px-4 py-3 font-mono text-[#D8C8B2]">{enq.referenceId}</td>
                      <td className="px-4 py-3">
                        <strong className="block text-white font-medium">{enq.fullName}</strong>
                        <span className="text-[11px] text-[#8E7F6C]">{enq.companyName} {enq.country ? `(${enq.country})` : ''}</span>
                      </td>
                      <td className="px-4 py-3">
                        <span className="block text-[#D8C8B2] font-medium">{enq.productOfInterest}</span>
                        <span className="text-[11px] text-[#8E7F6C]">{enq.estimatedQuantity}</span>
                      </td>
                      <td className="px-4 py-3">
                        <select
                          value={enq.status}
                          onChange={(e) => handleStatusChange(enq.referenceId, e.target.value as EnquiryRecord['status'])}
                          className="bg-[#0F100F] border border-[#333633] rounded px-2 py-1 text-[11px] text-white focus:outline-none focus:border-[#A88B68]"
                        >
                          <option value="NEW_UNASSIGNED">New / Unassigned</option>
                          <option value="QUOTED">Quotation Sent</option>
                          <option value="SAMPLE_DISPATCHED">Sample Dispatched</option>
                          <option value="CLOSED">Closed</option>
                        </select>
                      </td>
                      <td className="px-4 py-3 text-[11px] text-[#8E7F6C] whitespace-nowrap">
                        {new Date(enq.receivedAt).toLocaleDateString('en-GB', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </td>
                      <td className="px-4 py-3 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => setSelectedEnquiry(enq)}
                            className="p-1.5 rounded text-[#A88B68] hover:text-white hover:bg-[#A88B68]/20 transition-colors"
                            title="View inquiry details"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(enq.referenceId)}
                            className="p-1.5 rounded text-rose-400 hover:text-rose-200 hover:bg-rose-950/40 transition-colors"
                            title="Delete record"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Detail Modal */}
        {selectedEnquiry && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-[#161716] border border-[#2C2E2C] rounded-sm max-w-lg w-full p-6 space-y-4 shadow-2xl">
              <div className="flex items-center justify-between pb-3 border-b border-[#232423]">
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-[#A88B68] font-bold block">
                    Inquiry Reference
                  </span>
                  <h3 className="font-serif text-lg font-bold text-white">
                    {selectedEnquiry.referenceId}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedEnquiry(null)}
                  className="text-xs text-[#8E7F6C] hover:text-white"
                >
                  Close
                </button>
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <span className="text-[#8E7F6C] block">Client:</span>
                  <p className="text-white font-medium">{selectedEnquiry.fullName} &bull; {selectedEnquiry.companyName}</p>
                  <p className="text-[#D8C8B2]">{selectedEnquiry.email} {selectedEnquiry.phone ? `| ${selectedEnquiry.phone}` : ''}</p>
                </div>

                <div>
                  <span className="text-[#8E7F6C] block">Product & Volume:</span>
                  <p className="text-white font-medium">{selectedEnquiry.productOfInterest} ({selectedEnquiry.estimatedQuantity})</p>
                </div>

                {selectedEnquiry.message && (
                  <div>
                    <span className="text-[#8E7F6C] block">Buyer Message:</span>
                    <p className="p-2.5 bg-[#0F100F] rounded text-[#B7AA98] border border-[#2C2E2C] mt-1">
                      {selectedEnquiry.message}
                    </p>
                  </div>
                )}
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedEnquiry(null)}
                  className="px-4 py-2 bg-white/5 border border-white/10 rounded-sm text-xs text-white"
                >
                  Done
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminGuard>
  );
}
