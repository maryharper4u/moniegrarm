import Image from 'next/image';
import { StatusStepper, Step } from './StatusStepper';
import { Card, CardContent } from './ui/card';
import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';
import { Transaction, Update } from './data/mockTrackingData';

type TransactionTrackerProps = {
  trackingInfo: Transaction;
  closeModal: () => void;
};

export const TransactionTracker = ({ trackingInfo, closeModal }: TransactionTrackerProps) => {
  const mapStatus = (status: string): 'processing' | 'ready' | 'pickedUp' | 'Cancelled' | 'On Hold' => {
    const s = status.toLowerCase();

    if (s.includes('cancel')) return 'Cancelled';
    if (s.includes('hold') || s.includes('pending review')) return 'On Hold';
    if (s.includes('in transit') || s.includes('initiated') || s.includes('sent')) return 'processing';
    if (s.includes('available') || s.includes('ready')) return 'ready';
    if (s.includes('delivered') || s.includes('completed') || s.includes('picked')) return 'pickedUp';

    return 'processing';
  };

  const currentStatus = mapStatus(trackingInfo.status);
  const isCancelled = currentStatus === 'Cancelled';
  const isOnHold = currentStatus === 'On Hold';

  const steps: Step[] = [
    {
      label: 'Processing',
      status: isCancelled || isOnHold ? 'pending' : currentStatus === 'processing' ? 'active' : currentStatus === 'ready' || currentStatus === 'pickedUp' ? 'complete' : 'pending'
    },
    { label: 'Ready for Pickup', status: isCancelled || isOnHold ? 'pending' : currentStatus === 'ready' ? 'active' : currentStatus === 'pickedUp' ? 'complete' : 'pending' },
    { label: 'Picked Up', status: isCancelled || isOnHold ? 'pending' : currentStatus === 'pickedUp' ? 'active' : 'pending' }
  ];

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center justify-between gap-2 mb-9">
          <Image src="https://i.imgur.com/1Kql9EF.png" width={200} height={46} alt="logo" className="w-[122px] md:w-[200px] h-7 md:h-[46px]" />

          <button onClick={closeModal} className="bg-[#DA291C] text-white px-3 sm:px-4 py-2 rounded-md">
            Close
          </button>
        </div>

        {/* Stepper */}
        <StatusStepper steps={steps} />

        {/* Transaction Updates (Timeline) */}
        {isCancelled && (
          <Card className="border-destructive bg-destructive/5">
            <CardContent className="pt-6">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-destructive/10 flex items-center justify-center shrink-0">
                  <span className="text-destructive text-xl font-bold">!</span>
                </div>
                <div>
                  <h3 className="font-bold text-destructive text-lg">Transaction Cancelled</h3>
                  <p className="text-foreground/80 mt-1">This transaction has been Cancelled. Please contact customer support for more information or to initiate a new transfer.</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {isOnHold && (
          <Card className="border-orange-500 bg-orange-50 dark:bg-orange-950/20">
            <CardContent className="pt-6">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center shrink-0">
                  <span className="text-orange-600 dark:text-orange-400 text-xl font-bold">⏸</span>
                </div>
                <div>
                  <h3 className="font-bold text-orange-700 dark:text-orange-400 text-lg">Transaction On Hold</h3>
                  <p className="text-foreground/80 mt-1">This transaction is currently on hold pending review. This is a routine security measure. We&apos;ll notify you once processing resumes.</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {!isCancelled && !isOnHold && trackingInfo.updates && trackingInfo.updates.length > 0 && (
          <Card>
            <CardContent className="pt-6">
              <h3 className="text-lg font-bold mb-4">Transaction Updates</h3>
              <div className="flex flex-col space-y-6">
                {trackingInfo.updates.map((update: Update, index: number) => (
                  <div key={index} className="flex items-start relative">
                    {/* Line */}
                    {index !== trackingInfo.updates!.length - 1 && <div className="absolute top-6 left-3 w-0.5 h-full bg-gray-300 z-0"></div>}

                    {/* Circle */}
                    <div className="w-6 h-6 rounded-full flex items-center justify-center bg-[#DA291C] text-white z-10 shrink-0">
                      <Check size={15} />
                    </div>

                    {/* Content */}
                    <div className="ml-4">
                      <p className="font-medium text-gray-800">{update.status}</p>
                      <p className="text-gray-500 text-sm">{update.date}</p>
                      <p className="text-gray-700 mt-1">{update.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Transaction Details */}
        <Card>
          <CardContent className="pt-6 space-y-3">
            <h3 className="font-bold text-gray-700 mb-4">Transaction Details</h3>
            <div className="flex justify-between border-b pb-2">
              <span className="text-gray-500">Reference #:</span>
              <span className="font-medium">{trackingInfo.reference}</span>
            </div>
            <div className="flex justify-between border-b pb-2">
              <span className="text-gray-500">Sender:</span>
              <span className="font-medium">
                {trackingInfo.sender.name} ({trackingInfo.sender.country})
              </span>
            </div>
            <div className="flex justify-between border-b pb-2">
              <span className="text-gray-500">Receiver:</span>
              <span className="font-medium">
                {trackingInfo.receiver.name} ({trackingInfo.receiver.city}, {trackingInfo.receiver.country})
              </span>
            </div>
            <div className="flex justify-between border-b pb-2">
              <span className="text-gray-500">Current Status:</span>
              <span className={cn('font-semibold', isCancelled && 'text-destructive', isOnHold && 'text-orange-600 dark:text-orange-400', !isCancelled && !isOnHold && 'text-green-700')}>
                {trackingInfo.status}
              </span>
            </div>
            {trackingInfo.pickupLocation && (
              <div className="flex justify-between border-b pb-2">
                <span className="text-gray-500">Pickup Location:</span>
                <span className="font-medium">{trackingInfo.pickupLocation}</span>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};