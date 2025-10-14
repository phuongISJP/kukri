'use client';

import React, {useState} from 'react';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle
} from '@/components/ui/dialog';
import {BulkAction} from '@/types/cfd';
import {Power, PowerOff} from 'lucide-react';
import {getTestIdValue} from '@/utils/testId';
import {Button} from '../ui/tailwind';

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
            default:
                return '';
        }
    };

    if (selectedCount === 0) {
        return null;
    }

    return (
        <>
            {/* Mobile: Full-width sticky bar at bottom */}
            {/* Desktop: Centered floating panel */}
            <div
                className="fixed bottom-0 left-0 right-0 sm:bottom-4 sm:left-1/2 sm:right-auto
                   sm:transform sm:-translate-x-1/2 sm:w-auto w-full
                   bg-white border-t sm:border sm:rounded-lg shadow-lg p-3 sm:p-4 z-50"
                data-testid={getTestIdValue("bulk-actions-panel")}
            >
                <div className="flex items-center justify-between sm:space-x-4">
          <span className="text-xs sm:text-sm font-medium text-gray-700 flex-shrink-0">
            {selectedCount} rule{selectedCount > 1 ? 's' : ''} selected
          </span>

                    <div className="flex space-x-1 sm:space-x-2">
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleBulkAction('enable')}
                            disabled={disabled}
                            data-testid={getTestIdValue("bulk-enable-button")}
                            className="flex items-center space-x-1 text-xs sm:text-sm px-2 sm:px-4"
                        >
                            <Power className="h-3 w-3 sm:h-4 sm:w-4"/>
                            <span className="hidden sm:inline">Enable</span>
                        </Button>

                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleBulkAction('disable')}
                            disabled={disabled}
                            data-testid={getTestIdValue("bulk-disable-button")}
                            className="flex items-center space-x-1 text-xs sm:text-sm px-2 sm:px-4"
                        >
                            <PowerOff className="h-3 w-3 sm:h-4 sm:w-4"/>
                            <span className="hidden sm:inline">Disable</span>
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
                            variant="default"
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
