'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { BulkAction } from '@/types/cfd';
import { Power, PowerOff, Trash2 } from 'lucide-react';
import { getTestIdValue } from '@/utils/testId';

interface BulkActionsPanelProps {
  selectedCount: number;
  onBulkAction: (action: BulkAction) => void;
  disabled?: boolean;
}

export const BulkActionsPanel: React.FC<BulkActionsPanelProps> = ({
  selectedCount,
  onBulkAction,
  disabled = false,
}) => {
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [pendingAction, setPendingAction] = useState<BulkAction | null>(null);

  const handleBulkAction = (type: BulkAction['type']) => {
    const action: BulkAction = {
      type,
      ruleIds: [], 
    };
    
    setPendingAction(action);
    setShowConfirmModal(true);
  };

  const confirmBulkAction = () => {
    if (pendingAction) {
      onBulkAction(pendingAction);
    }
    setShowConfirmModal(false);
    setPendingAction(null);
  };

  const cancelBulkAction = () => {
    setShowConfirmModal(false);
    setPendingAction(null);
  };

  const getActionDescription = () => {
    if (!pendingAction) return '';
    
    switch (pendingAction.type) {
      case 'enable':
        return `Enable ${selectedCount} selected rule${selectedCount > 1 ? 's' : ''}?`;
      case 'disable':
        return `Disable ${selectedCount} selected rule${selectedCount > 1 ? 's' : ''}?`;
      case 'delete':
        return `Delete ${selectedCount} selected rule${selectedCount > 1 ? 's' : ''}? This action cannot be undone.`;
      default:
        return '';
    }
  };

  if (selectedCount === 0) {
    return null;
  }

  return (
    <>
      <div
        className="fixed bottom-4 left-1/2 transform -translate-x-1/2 bg-white border border-gray-200 rounded-lg shadow-lg p-4 z-50"
        data-testid={getTestIdValue("bulk-actions-panel")}
      >
        <div className="flex items-center space-x-4">
          <span className="text-sm font-medium text-gray-700">
            {selectedCount} rule{selectedCount > 1 ? 's' : ''} selected
          </span>
          
          <div className="flex space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleBulkAction('enable')}
              disabled={disabled}
              data-testid={getTestIdValue("bulk-enable-button")}
              className="flex items-center space-x-1"
            >
              <Power className="h-4 w-4" />
              <span>Enable</span>
            </Button>
            
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleBulkAction('disable')}
              disabled={disabled}
              data-testid={getTestIdValue("bulk-disable-button")}
              className="flex items-center space-x-1"
            >
              <PowerOff className="h-4 w-4" />
              <span>Disable</span>
            </Button>
            
            <Button
              variant="destructive"
              size="sm"
              onClick={() => handleBulkAction('delete')}
              disabled={disabled}
              data-testid={getTestIdValue("bulk-delete-button")}
              className="flex items-center space-x-1"
            >
              <Trash2 className="h-4 w-4" />
              <span>Delete</span>
            </Button>
          </div>
        </div>
      </div>

      <Dialog open={showConfirmModal} onOpenChange={setShowConfirmModal}>
        <DialogContent data-testid={getTestIdValue("bulk-confirm-modal")}>
          <DialogHeader>
            <DialogTitle>Confirm Bulk Action</DialogTitle>
            <DialogDescription>
              {getActionDescription()}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={cancelBulkAction}
              data-testid={getTestIdValue("cancel-bulk-action")}
            >
              Cancel
            </Button>
            <Button
              variant={pendingAction?.type === 'delete' ? 'destructive' : 'default'}
              onClick={confirmBulkAction}
              data-testid={getTestIdValue("confirm-bulk-action")}
            >
              Confirm
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};
