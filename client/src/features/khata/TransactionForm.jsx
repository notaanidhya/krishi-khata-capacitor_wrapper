/**
 * TransactionForm — Mobile-friendly modal form for adding Khata entries.
 *
 * Features:
 * - Toggle between Income / Expense with large touch buttons
 * - Category dropdown auto-filters by selected type
 * - Amount input with ₹ prefix
 * - Date picker defaulting to today
 * - Optional description field
 */

import React, { useState } from 'react';
import { X, IndianRupee, Calendar, Tag, FileText } from 'lucide-react';
import { useActiveFarm } from '../../context/ActiveFarmContext';
import { useAddTransaction } from '../../hooks/useKhata';

// ── Category Definitions ──────────────────────────────────────
const EXPENSE_CATEGORIES = [
  { value: 'seeds', label: '🌱 Seeds' },
  { value: 'fertilizer', label: '🧪 Fertilizer' },
  { value: 'pesticide', label: '🐛 Pesticide' },
  { value: 'labor', label: '👷 Labor' },
  { value: 'tractor_rent', label: '🚜 Tractor Rent' },
  { value: 'equipment', label: '🔧 Equipment' },
  { value: 'irrigation', label: '💧 Irrigation' },
  { value: 'transport', label: '🚚 Transport' },
  { value: 'other_expense', label: '📦 Other Expense' },
];

const INCOME_CATEGORIES = [
  { value: 'mandi_sale', label: '🏪 Mandi Sale' },
  { value: 'subsidy', label: '🏛️ Subsidy' },
  { value: 'other_income', label: '💰 Other Income' },
];

const TransactionForm = ({ isOpen, onClose }) => {
  const { activeFarm } = useActiveFarm();
  const addMutation = useAddTransaction();

  // ── Form State ────────────────────────────────────────────
  const [type, setType] = useState('expense');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [transactionDate, setTransactionDate] = useState(
    new Date().toISOString().split('T')[0]
  );

  const categories = type === 'expense' ? EXPENSE_CATEGORIES : INCOME_CATEGORIES;

  // Reset category when type changes
  const handleTypeChange = (newType) => {
    setType(newType);
    setCategory('');
  };

  // ── Submit Handler ────────────────────────────────────────
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!amount || !category) return;

    addMutation.mutate(
      {
        type,
        amount: parseFloat(amount),
        category,
        description: description.trim() || null,
        farm_id: activeFarm?.id || null,
        transaction_date: transactionDate,
      },
      {
        onSuccess: () => {
          // Reset form and close
          setAmount('');
          setCategory('');
          setDescription('');
          setTransactionDate(new Date().toISOString().split('T')[0]);
          onClose();
        },
      }
    );
  };

  if (!isOpen) return null;

  return (
    /* ── Backdrop ─────────────────────────────────────────── */
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 backdrop-blur-sm">

      {/* ── Modal Card ──────────────────────────────────────── */}
      <div className="w-full max-w-lg bg-white rounded-t-3xl shadow-2xl animate-slide-up max-h-[90vh] overflow-y-auto">

        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-gray-100">
          <h2 className="text-lg font-bold text-gray-800">Add Transaction</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-100 active:bg-gray-200 transition-colors"
            aria-label="Close"
          >
            <X size={20} className="text-gray-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-5">

          {/* ── Type Toggle ──────────────────────────────────── */}
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => handleTypeChange('expense')}
              className={`py-3.5 rounded-xl font-bold text-sm transition-all ${
                type === 'expense'
                  ? 'bg-red-500 text-white shadow-lg shadow-red-200 scale-[1.02]'
                  : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
              }`}
            >
              ↗ Expense
            </button>
            <button
              type="button"
              onClick={() => handleTypeChange('income')}
              className={`py-3.5 rounded-xl font-bold text-sm transition-all ${
                type === 'income'
                  ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-200 scale-[1.02]'
                  : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
              }`}
            >
              ↙ Income
            </button>
          </div>

          {/* ── Amount ───────────────────────────────────────── */}
          <div>
            <label className="flex items-center gap-1.5 text-xs font-semibold text-gray-500 uppercase mb-2">
              <IndianRupee size={14} /> Amount
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold text-lg">₹</span>
              <input
                type="number"
                inputMode="decimal"
                step="0.01"
                min="0.01"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                required
                className="w-full pl-10 pr-4 py-4 text-xl font-bold rounded-xl border-2 border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 outline-none transition-all"
              />
            </div>
          </div>

          {/* ── Category ─────────────────────────────────────── */}
          <div>
            <label className="flex items-center gap-1.5 text-xs font-semibold text-gray-500 uppercase mb-2">
              <Tag size={14} /> Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
              className="w-full px-4 py-3.5 rounded-xl border-2 border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 outline-none text-base bg-white appearance-none transition-all"
            >
              <option value="" disabled>Select a category...</option>
              {categories.map((cat) => (
                <option key={cat.value} value={cat.value}>
                  {cat.label}
                </option>
              ))}
            </select>
          </div>

          {/* ── Date ──────────────────────────────────────────── */}
          <div>
            <label className="flex items-center gap-1.5 text-xs font-semibold text-gray-500 uppercase mb-2">
              <Calendar size={14} /> Date
            </label>
            <input
              type="date"
              value={transactionDate}
              onChange={(e) => setTransactionDate(e.target.value)}
              required
              className="w-full px-4 py-3.5 rounded-xl border-2 border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 outline-none text-base transition-all"
            />
          </div>

          {/* ── Description (optional) ───────────────────────── */}
          <div>
            <label className="flex items-center gap-1.5 text-xs font-semibold text-gray-500 uppercase mb-2">
              <FileText size={14} /> Note (optional)
            </label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g. 2 bags of DAP fertilizer"
              maxLength={255}
              className="w-full px-4 py-3.5 rounded-xl border-2 border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 outline-none text-base transition-all"
            />
          </div>

          {/* ── Submit Button ─────────────────────────────────── */}
          <button
            type="submit"
            disabled={addMutation.isPending || !amount || !category}
            className={`w-full py-4 rounded-xl font-bold text-base text-white transition-all ${
              type === 'expense'
                ? 'bg-red-500 hover:bg-red-600 active:bg-red-700 disabled:bg-red-300'
                : 'bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700 disabled:bg-emerald-300'
            } disabled:cursor-not-allowed shadow-lg`}
          >
            {addMutation.isPending ? (
              <span className="flex items-center justify-center gap-2">
                <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                Saving...
              </span>
            ) : (
              `Save ${type === 'expense' ? 'Expense' : 'Income'}`
            )}
          </button>

          {/* ── Error Display ─────────────────────────────────── */}
          {addMutation.isError && (
            <p className="text-center text-sm text-red-500 bg-red-50 rounded-lg py-2">
              Failed to save. Please try again.
            </p>
          )}
        </form>
      </div>
    </div>
  );
};

export default TransactionForm;
