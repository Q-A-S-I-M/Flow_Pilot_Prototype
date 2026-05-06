import React from 'react';
import { Check, X, Loader2, Minus } from 'lucide-react';

const StatusBadge = ({ status, size = 'md' }) => {
  const sizeClasses = {
    sm: 'px-1.5 py-0.5 text-[10px]',
    md: 'px-2 py-1 text-xs',
    lg: 'px-3 py-1.5 text-sm'
  };

  const iconSize = size === 'sm' ? 12 : size === 'md' ? 14 : 16;

  const statusConfigs = {
    pass: { bg: 'bg-green-100', text: 'text-green-700', icon: Check },
    fail: { bg: 'bg-red-100', text: 'text-red-700', icon: X },
    pending: { bg: 'bg-amber-100', text: 'text-amber-700', icon: Loader2, animate: 'animate-spin' },
    na: { bg: 'bg-gray-100', text: 'text-gray-500', icon: Minus }
  };

  const config = statusConfigs[status] || statusConfigs.pending;
  const Icon = config.icon;

  return (
    <span className={`${sizeClasses[size]} rounded-full font-bold uppercase flex items-center space-x-1 ${config.bg} ${config.text}`}>
      <Icon size={iconSize} className={config.animate} strokeWidth={3} />
    </span>
  );
};

export default StatusBadge;
