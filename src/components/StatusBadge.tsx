import React from 'react';
import { cn } from '../lib/utils';
import { LoanStatus } from '../types';

interface StatusBadgeProps {
  status: LoanStatus;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const styles = {
    'Draft': 'bg-gray-100 text-gray-700 border-gray-200',
    'Risk Review': 'bg-blue-100 text-blue-700 border-blue-200',
    'Credit Committee Review': 'bg-purple-100 text-purple-700 border-purple-200',
    'Approved': 'bg-green-100 text-green-700 border-green-200',
    'Rejected': 'bg-red-100 text-red-700 border-red-200',
  };

  return (
    <span className={cn(
      "px-2.5 py-0.5 rounded-full text-xs font-medium border whitespace-nowrap",
      styles[status],
      className
    )}>
      {status}
    </span>
  );
}
