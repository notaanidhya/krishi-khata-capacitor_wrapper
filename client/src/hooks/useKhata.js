/**
 * TanStack Query hooks for the Kisan Khata ledger.
 *
 * useTransactions — fetches the transaction list filtered by active farm
 * useSummary     — fetches the aggregated income/expense summary
 * useAddTransaction — mutation that creates a new entry + invalidates cache
 * useDeleteTransaction — mutation that removes an entry + invalidates cache
 */

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getTransactions, getSummary, addTransaction, deleteTransaction } from '../api/khata';

const KHATA_KEYS = {
  transactions: (farmId) => ['khata', 'transactions', farmId],
  summary: (farmId) => ['khata', 'summary', farmId],
};

/**
 * Fetch transactions for a given farm.
 * Pass farmId = null to fetch all transactions across farms.
 */
export const useTransactions = (farmId) => {
  return useQuery({
    queryKey: KHATA_KEYS.transactions(farmId),
    queryFn: () => getTransactions({ farm_id: farmId }),
    staleTime: 1000 * 60 * 2, // 2 minutes
  });
};

/**
 * Fetch aggregated summary for a given farm.
 */
export const useSummary = (farmId) => {
  return useQuery({
    queryKey: KHATA_KEYS.summary(farmId),
    queryFn: () => getSummary(farmId),
    staleTime: 1000 * 60 * 2,
  });
};

/**
 * Mutation: add a new transaction.
 * On success, invalidates both the transaction list and summary caches.
 */
export const useAddTransaction = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: addTransaction,
    onSuccess: () => {
      // Invalidate all khata queries to refresh list + summary
      queryClient.invalidateQueries({ queryKey: ['khata'] });
    },
  });
};

/**
 * Mutation: delete a transaction by ID.
 * On success, invalidates both the transaction list and summary caches.
 */
export const useDeleteTransaction = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteTransaction,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['khata'] });
    },
  });
};
