/**
 * KhataPage — Main dashboard for the Kisan Khata digital ledger.
 *
 * Layout (mobile-first):
 * ┌─────────────────────────────┐
 * │  Summary Card (Income/Exp)  │
 * ├─────────────────────────────┤
 * │  [ + Add Transaction ]      │
 * ├─────────────────────────────┤
 * │  Transaction Card           │
 * │  Transaction Card           │
 * │  Transaction Card           │
 * │  ...scrollable...           │
 * └─────────────────────────────┘
 */

import React, { useState } from 'react';
import {
  Plus,
  TrendingUp,
  TrendingDown,
  Wallet,
  Trash2,
  Loader2,
  AlertCircle,
  BookOpen,
} from 'lucide-react';

import { useActiveFarm } from '../context/ActiveFarmContext';
import { useTransactions, useSummary, useDeleteTransaction } from '../hooks/useKhata';
import TransactionForm from '../features/khata/TransactionForm';

// ── Category label + emoji map ─────────────────────────────────
const CATEGORY_META = {
  seeds:          { label: 'Seeds',        icon: '🌱' },
  fertilizer:     { label: 'Fertilizer',   icon: '🧪' },
  pesticide:      { label: 'Pesticide',    icon: '🐛' },
  labor:          { label: 'Labor',        icon: '👷' },
  tractor_rent:   { label: 'Tractor Rent', icon: '🚜' },
  equipment:      { label: 'Equipment',    icon: '🔧' },
  irrigation:     { label: 'Irrigation',   icon: '💧' },
  transport:      { label: 'Transport',    icon: '🚚' },
  other_expense:  { label: 'Other',        icon: '📦' },
  mandi_sale:     { label: 'Mandi Sale',   icon: '🏪' },
  subsidy:        { label: 'Subsidy',      icon: '🏛️' },
  other_income:   { label: 'Other Income', icon: '💰' },
};

// ── Format currency ────────────────────────────────────────────
const formatINR = (value) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value);
};

// ── Format date as "12 May 2026" ───────────────────────────────
const formatDate = (dateStr) => {
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
};

// ═══════════════════════════════════════════════════════════════
//  SUMMARY CARD
// ═══════════════════════════════════════════════════════════════
const SummaryCard = ({ summary, isLoading }) => {
  if (isLoading) {
    return (
      <div className="bg-gradient-to-br from-emerald-600 to-emerald-800 rounded-2xl p-5 text-white animate-pulse">
        <div className="h-6 bg-white/20 rounded w-1/2 mb-4" />
        <div className="grid grid-cols-3 gap-3">
          <div className="h-12 bg-white/10 rounded-xl" />
          <div className="h-12 bg-white/10 rounded-xl" />
          <div className="h-12 bg-white/10 rounded-xl" />
        </div>
      </div>
    );
  }

  const data = summary || { total_income: 0, total_expense: 0, net_profit: 0 };

  return (
    <div className="bg-gradient-to-br from-emerald-600 to-emerald-800 rounded-2xl p-5 text-white shadow-xl shadow-emerald-200/50">
      {/* Net Profit Header */}
      <div className="flex items-center gap-2 mb-1">
        <Wallet size={18} className="text-emerald-200" />
        <span className="text-xs font-semibold uppercase tracking-wider text-emerald-200">
          Net Profit
        </span>
      </div>
      <p className={`text-3xl font-extrabold mb-4 ${data.net_profit < 0 ? 'text-red-300' : 'text-white'}`}>
        {formatINR(data.net_profit)}
      </p>

      {/* Income / Expense Breakdown */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3">
          <div className="flex items-center gap-1.5 mb-1">
            <TrendingUp size={14} className="text-emerald-300" />
            <span className="text-[11px] font-semibold uppercase text-emerald-200">Income</span>
          </div>
          <p className="text-lg font-bold">{formatINR(data.total_income)}</p>
        </div>
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3">
          <div className="flex items-center gap-1.5 mb-1">
            <TrendingDown size={14} className="text-red-300" />
            <span className="text-[11px] font-semibold uppercase text-red-200">Expense</span>
          </div>
          <p className="text-lg font-bold">{formatINR(data.total_expense)}</p>
        </div>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
//  TRANSACTION CARD
// ═══════════════════════════════════════════════════════════════
const TransactionCard = ({ txn, onDelete, isDeleting }) => {
  const meta = CATEGORY_META[txn.category] || { label: txn.category, icon: '📋' };
  const isExpense = txn.type === 'expense';

  return (
    <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 flex items-center gap-3 active:scale-[0.98] transition-transform">
      {/* Category Icon */}
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl shrink-0 ${
        isExpense ? 'bg-red-50' : 'bg-emerald-50'
      }`}>
        {meta.icon}
      </div>

      {/* Details */}
      <div className="flex-1 min-w-0">
        <p className="font-semibold text-gray-800 text-sm truncate">{meta.label}</p>
        {txn.description && (
          <p className="text-xs text-gray-400 truncate">{txn.description}</p>
        )}
        <p className="text-[11px] text-gray-400 mt-0.5">{formatDate(txn.transaction_date)}</p>
      </div>

      {/* Amount */}
      <div className="text-right shrink-0">
        <p className={`font-bold text-base ${isExpense ? 'text-red-500' : 'text-emerald-600'}`}>
          {isExpense ? '-' : '+'}{formatINR(txn.amount)}
        </p>
      </div>

      {/* Delete Button */}
      <button
        onClick={() => onDelete(txn.id)}
        disabled={isDeleting}
        className="p-2 rounded-lg hover:bg-red-50 active:bg-red-100 transition-colors shrink-0"
        aria-label="Delete transaction"
      >
        {isDeleting ? (
          <Loader2 size={16} className="text-red-400 animate-spin" />
        ) : (
          <Trash2 size={16} className="text-gray-300 hover:text-red-400 transition-colors" />
        )}
      </button>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
//  EMPTY STATE
// ═══════════════════════════════════════════════════════════════
const EmptyState = () => (
  <div className="flex flex-col items-center justify-center py-16 text-center">
    <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center mb-4">
      <BookOpen size={28} className="text-emerald-400" />
    </div>
    <h3 className="font-bold text-gray-700 mb-1">No entries yet</h3>
    <p className="text-sm text-gray-400 max-w-[240px]">
      Tap the button below to record your first income or expense.
    </p>
  </div>
);

// ═══════════════════════════════════════════════════════════════
//  KHATA PAGE (Main Export)
// ═══════════════════════════════════════════════════════════════
const KhataPage = () => {
  const { activeFarm } = useActiveFarm();
  const farmId = activeFarm?.id || null;

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  // ── Data Fetching ────────────────────────────────────────
  const {
    data: transactions = [],
    isLoading: txnLoading,
    isError: txnError,
  } = useTransactions(farmId);

  const {
    data: summary,
    isLoading: summaryLoading,
  } = useSummary(farmId);

  const deleteMutation = useDeleteTransaction();

  // ── Delete Handler ───────────────────────────────────────
  const handleDelete = (id) => {
    setDeletingId(id);
    deleteMutation.mutate(id, {
      onSettled: () => setDeletingId(null),
    });
  };

  return (
    <div className="px-4 py-5 max-w-lg mx-auto space-y-5 pb-28">

      {/* ── Summary Card ─────────────────────────────────── */}
      <SummaryCard summary={summary} isLoading={summaryLoading} />

      {/* ── Add Transaction Button ───────────────────────── */}
      <button
        onClick={() => setIsFormOpen(true)}
        className="w-full py-4 bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700 text-white font-bold text-base rounded-xl shadow-lg shadow-emerald-200/60 flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
      >
        <Plus size={20} strokeWidth={3} />
        Add Transaction
      </button>

      {/* ── Transaction List ─────────────────────────────── */}
      <div>
        <h2 className="text-xs font-bold uppercase text-gray-400 tracking-wider mb-3">
          Recent Transactions
        </h2>

        {/* Loading State */}
        {txnLoading && (
          <div className="flex justify-center py-12">
            <Loader2 size={28} className="text-emerald-500 animate-spin" />
          </div>
        )}

        {/* Error State */}
        {txnError && (
          <div className="flex items-center gap-2 bg-red-50 text-red-600 p-4 rounded-xl border border-red-200">
            <AlertCircle size={18} />
            <p className="text-sm">Failed to load transactions. Pull down to retry.</p>
          </div>
        )}

        {/* Empty State */}
        {!txnLoading && !txnError && transactions.length === 0 && <EmptyState />}

        {/* Transaction Cards */}
        {!txnLoading && !txnError && transactions.length > 0 && (
          <div className="space-y-3">
            {transactions.map((txn) => (
              <TransactionCard
                key={txn.id}
                txn={txn}
                onDelete={handleDelete}
                isDeleting={deletingId === txn.id}
              />
            ))}
          </div>
        )}
      </div>

      {/* ── Transaction Form Modal ───────────────────────── */}
      <TransactionForm isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} />
    </div>
  );
};

export default KhataPage;
