export interface Update {
  date: string;
  status: string;
  description: string;
}

export interface Person {
  name: string;
  country: string;
  city?: string;
}

export interface Transaction {
  reference: string;
  lastName: string;
  sender: Person;
  receiver: Person;
  status: string;
  updates?: Update[];
  pickupLocation?: string | null;
}

export const mockTrackingData: Transaction[] = [
  {
    reference: 'LMN4567890',
    lastName: 'Brown',
    sender: { name: 'Alice Brown', country: 'USA' },
    receiver: { name: 'Bob Brown', country: 'USA', city: 'Kansas' },
    status: 'Ready For Pickup', // or "Processing" if you prefer
    updates: [
      {
        date: 'November 10, 2025, 09:00 AM',
        status: 'Transaction initiated',
        description: 'Sender initiated the transfer in USA.'
      },
      {
        date: 'November 10, 2025, 03:00 PM',
        status: 'Funds Sent',
        description: 'Funds have been sent from sender’s account.'
      },
      {
        date: 'November 11, 2025, 08:00 AM',
        status: 'In Transit',
        description: 'Funds are currently in transit to the recipient’s location.'
      },
      {
        date: 'November 15, 2025, 10:00 AM',
        status: 'Available for Pickup',
        description: 'Funds are now available for pickup at a MoneyGram agent in London.'
      }
    ],
    pickupLocation: 'Kansas, USA'
  },
  {
    reference: 'LMN23456789',
    lastName: 'Willie',
    sender: { name: 'Buks Mendy', country: 'USA' },
    receiver: { name: 'Kaleb Willie', country: 'USA', city: 'Dallas' },
    status: 'In Transit', // or "Processing" if you prefer
    updates: [
      {
        date: 'November 13, 2025, 09:00 AM',
        status: 'Transaction initiated',
        description: 'Sender initiated the transfer in USA.'
      },
      {
        date: 'November 13, 2025, 02:00 PM',
        status: 'Funds Sent',
        description: 'Funds have been sent from sender’s account.'
      },
      {
        date: 'November 14, 2025, 08:00 AM',
        status: 'In Transit',
        description: 'Funds are currently in transit to the recipient’s location.'
      }
    ],
    pickupLocation: 'Dallas, USA'
  },
  {
    reference: 'ABC1234567',
    lastName: 'Smith',
    sender: { name: 'John Smith', country: 'USA' },
    receiver: { name: 'Jane Smith', country: 'UK', city: 'London' },
    status: 'On Hold',
    updates: [
      {
        date: 'November 10, 2025, 09:00 AM',
        status: 'Transaction initiated',
        description: 'Sender initiated the transfer in USA.'
      },
      {
        date: 'November 10, 2025, 03:00 PM',
        status: 'Funds Sent',
        description: 'Funds have been sent from sender’s account.'
      },
      {
        date: 'November 11, 2025, 08:00 AM',
        status: 'In Transit',
        description: 'Funds are currently in transit to the recipient’s location.'
      },
      {
        date: 'November 15, 2025, 10:00 AM',
        status: 'Available for Pickup',
        description: 'Funds are now available for pickup at a MoneyGram agent in London.'
      }
    ],
    pickupLocation: 'London, UK'
  },
  {
    reference: 'ABC56235637',
    lastName: 'Salas',
    sender: { name: 'Wales Denkas', country: 'USA' },
    receiver: { name: 'Bukas Salas', country: 'USA', city: 'New York' },
    status: 'Cancelled',
    updates: [
      {
        date: 'November 10, 2025, 09:00 AM',
        status: 'Transaction initiated',
        description: 'Sender initiated the transfer in USA.'
      },
      {
        date: 'November 10, 2025, 03:00 PM',
        status: 'Funds Sent',
        description: 'Funds have been sent from sender’s account.'
      },
      {
        date: 'November 11, 2025, 08:00 AM',
        status: 'In Transit',
        description: 'Funds are currently in transit to the recipient’s location.'
      },
      {
        date: 'November 15, 2025, 10:00 AM',
        status: 'Available for Pickup',
        description: 'Funds are now available for pickup at a MoneyGram agent in London.'
      }
    ],
    pickupLocation: 'New York, USA'
  },
  {
    reference: 'XYZ9876543',
    lastName: 'Johnson',
    sender: { name: 'Emily Johnson', country: 'USA' },
    receiver: { name: 'Michael Johnson', country: 'USA', city: 'Los Angeles' },
    status: 'Completed',
    updates: [
      {
        date: 'November 09, 2025, 11:00 AM',
        status: 'Transaction initiated',
        description: 'Sender initiated the transfer in Germany.'
      },
      {
        date: 'November 09, 2025, 04:00 PM',
        status: 'Funds Sent',
        description: 'Funds have been sent from sender’s account.'
      },
      {
        date: 'November 10, 2025, 10:00 AM',
        status: 'Funds Delivered',
        description: 'Funds have been successfully delivered to Michael Johnson in Toronto.'
      }
    ],
    pickupLocation: null
  }
];
