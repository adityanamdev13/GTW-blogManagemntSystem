import React from 'react';
import { X, AlertTriangle, CheckCircle2, Trash2 } from 'lucide-react';

const ConfirmModal = ({ 
  isOpen, 
  onClose, 
  onConfirm, 
  title = "Are you sure?", 
  message = "This action cannot be undone. Please confirm to proceed.",
  confirmText = "Delete",
  cancelText = "Cancel",
  type = "danger" 
}) => {
  if (!isOpen) return null;

  const getTypeStyles = () => {
    switch (type) {
      case 'danger':
        return {
          icon: <Trash2 className="text-red-500" size={24} />,
          bg: 'bg-red-50',
          border: 'border-red-100',
          button: 'bg-red-500 hover:bg-red-600 shadow-red-200',
        };
      case 'warning':
        return {
          icon: <AlertTriangle className="text-amber-500" size={24} />,
          bg: 'bg-amber-50',
          border: 'border-amber-100',
          button: 'bg-amber-500 hover:bg-amber-600 shadow-amber-200',
        };
      case 'success':
        return {
          icon: <CheckCircle2 className="text-emerald-500" size={24} />,
          bg: 'bg-emerald-50',
          border: 'border-emerald-100',
          button: 'bg-emerald-500 hover:bg-emerald-600 shadow-emerald-200',
        };
      default:
        return {
          icon: <Trash2 className="text-primary" size={24} />,
          bg: 'bg-primary/5',
          border: 'border-primary/10',
          button: 'bg-primary hover:bg-primary/90 shadow-primary/20',
        };
    }
  };

  const styles = getTypeStyles();

  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-secondary/40 backdrop-blur-sm animate-in fade-in duration-300"
        onClick={onClose}
      />
      
      {/* Modal Container */}
      <div className="relative w-full max-w-md bg-white rounded-[32px] shadow-2xl shadow-secondary/20 overflow-hidden animate-in zoom-in-95 duration-300">
        <div className="p-8">
          {/* Header */}
          <div className="flex items-start justify-between mb-6">
            <div className={`w-14 h-14 rounded-2xl ${styles.bg} ${styles.border} border flex items-center justify-center`}>
              {styles.icon}
            </div>
            <button 
              onClick={onClose}
              className="p-2 hover:bg-gray-50 rounded-xl transition-colors text-gray-400 hover:text-secondary"
            >
              <X size={20} />
            </button>
          </div>

          {/* Content */}
          <div className="mb-8">
            <h3 className="text-2xl font-black text-secondary mb-3 leading-tight">
              {title}
            </h3>
            <p className="text-gray-500 font-medium leading-relaxed">
              {message}
            </p>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 px-6 py-4 rounded-2xl bg-gray-50 text-gray-500 font-black uppercase tracking-widest text-[10px] hover:bg-gray-100 transition-all"
            >
              {cancelText}
            </button>
            <button
              onClick={() => {
                onConfirm();
                onClose();
              }}
              className={`flex-1 px-6 py-4 rounded-2xl text-white font-black uppercase tracking-widest text-[10px] transition-all shadow-lg ${styles.button}`}
            >
              {confirmText}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfirmModal;