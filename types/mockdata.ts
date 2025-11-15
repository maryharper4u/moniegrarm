export type TransactionStatus = 'pending' | 'processing' | 'available' | 'completed';

export interface Transaction {
  referenceNumber: string;
  status: TransactionStatus;
  sender: {
    name: string;
    lastName: string;
    location: string;
  };
  receiver: {
    name: string;
    lastName: string;
    location: string;
  };
  amount: {
    sent: number;
    currency: string;
    fees: number;
    receiveAmount: number;
  };
  dates: {
    initiated: string;
    estimated: string;
    completed?: string;
  };
  statusTimestamps: {
    pending: string;
    processing: string;
    available: string;
    completed: string;
  };
  pickupLocation?: string;
}