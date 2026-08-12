export type VisitorStatus = 'New' | 'Interested' | 'Pending' | 'Not Interested';

export type Visitor = {
  id: string;
  name: string;
  phone: string;
  source: string;
  time: string;
  status: VisitorStatus;
  eventType: 'Wedding' | 'Corporate';
  city: string;
  date: string;
  guests: string;
  budget: string;
  initial: string;
  avatar?: string;
  highValue?: boolean;
};

export const VISITORS: Visitor[] = [
  {
    id: '1',
    name: 'Rahul Sharma',
    phone: '+91 98765 43210',
    source: 'WEBSITE LEAD',
    time: '10m ago',
    status: 'Interested',
    eventType: 'Wedding',
    city: 'Hyderabad',
    date: '25 Dec 2026',
    guests: '500',
    budget: '₹5,00,000',
    initial: 'R',
    highValue: true,
    avatar:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face',
  },
  {
    id: '2',
    name: 'Priya Singh',
    phone: '+91 91234 56789',
    source: 'WEBSITE LEAD',
    time: '1h ago',
    status: 'Pending',
    eventType: 'Corporate',
    city: 'Bangalore',
    date: '12 Jan 2027',
    guests: '200',
    budget: '₹2,50,000',
    initial: 'P',
  },
  {
    id: '3',
    name: 'Amit Patel',
    phone: '+91 99887 66554',
    source: 'REFERRAL',
    time: '3h ago',
    status: 'New',
    eventType: 'Wedding',
    city: 'Mumbai',
    date: '08 Mar 2027',
    guests: '350',
    budget: '₹4,00,000',
    initial: 'A',
  },
  {
    id: '4',
    name: 'Sneha Reddy',
    phone: '+91 90123 45678',
    source: 'INSTAGRAM',
    time: 'Yesterday',
    status: 'Not Interested',
    eventType: 'Corporate',
    city: 'Chennai',
    date: '20 Feb 2027',
    guests: '120',
    budget: '₹1,80,000',
    initial: 'S',
  },
];

export const statusStyles: Record<
  VisitorStatus,
  { bg: string; text: string; pillBg: string; pillText: string; dot: string }
> = {
  New: {
    bg: '#EAF4FF',
    text: '#2F6FED',
    pillBg: '#EAF4FF',
    pillText: '#2F6FED',
    dot: '#F5A623',
  },
  Interested: {
    bg: '#EDE7F6',
    text: '#6A4C93',
    pillBg: '#F3E8C8',
    pillText: '#9A6B1F',
    dot: '#2ECC71',
  },
  Pending: {
    bg: '#F8F0E4',
    text: '#C07A2C',
    pillBg: '#F8F0E4',
    pillText: '#C07A2C',
    dot: '#F1C40F',
  },
  'Not Interested': {
    bg: '#FDECEC',
    text: '#C0392B',
    pillBg: '#FDECEC',
    pillText: '#C0392B',
    dot: '#E74C3C',
  },
};
