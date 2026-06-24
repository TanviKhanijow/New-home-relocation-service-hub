import { generateId } from './utils'
import type {
  UserProfile, RelocationTask, Property, ServiceProvider, Utility, Job,
  Expense, Document, CommunityPost, Notification, CityData, ChatMessage
} from '@/types'

export const mockUser: UserProfile = {
  id: 'user-1', name: 'Rahul Sharma', email: 'rahul.sharma@email.com',
  phone: '+91 98765 43210', avatar: '', currentCity: 'Mumbai',
  destinationCity: 'Bangalore', movingDate: '2026-08-15',
  familySize: 3, budget: 500000, createdAt: '2026-01-10',
}

export const mockTasks: RelocationTask[] = [
  { id: generateId(), title: 'Research neighborhoods in destination city', category: 'before', completed: true, dueDate: '2026-07-01' },
  { id: generateId(), title: 'Create moving budget', category: 'before', completed: true, dueDate: '2026-07-05' },
  { id: generateId(), title: 'Find rental property', category: 'before', completed: false, dueDate: '2026-07-15' },
  { id: generateId(), title: 'Schedule movers', category: 'during', completed: false, dueDate: '2026-08-01' },
  { id: generateId(), title: 'Pack belongings room-wise', category: 'during', completed: true, dueDate: '2026-07-25' },
  { id: generateId(), title: 'Transfer bank accounts', category: 'during', completed: false, dueDate: '2026-08-05' },
  { id: generateId(), title: 'Setup electricity connection', category: 'after', completed: false, dueDate: '2026-08-10' },
  { id: generateId(), title: 'Update address on Aadhaar', category: 'after', completed: true, dueDate: '2026-08-12' },
  { id: generateId(), title: 'Explore local area', category: 'after', completed: false, dueDate: '2026-08-20' },
  { id: generateId(), title: 'Register kids in school', category: 'after', completed: false, dueDate: '2026-08-25' },
]

export const mockProperties: Property[] = [
  { id: generateId(), title: 'Modern 2BHK in Whitefield', location: 'Whitefield, Bangalore', price: 18000, type: 'Apartment', bedrooms: 2, bathrooms: 2, area: 1200, rating: 4.5, image: '', amenities: ['Parking', 'Gym', 'Pool'], description: 'Spacious apartment in a gated community with excellent amenities.' },
  { id: generateId(), title: 'Cozy 1BHK near ITPL', location: 'Brookefield, Bangalore', price: 12000, type: 'Apartment', bedrooms: 1, bathrooms: 1, area: 750, rating: 4.2, image: '', amenities: ['Parking', 'Security'], description: 'Affordable 1BHK perfect for singles close to IT corridor.' },
  { id: generateId(), title: 'Luxury 3BHK in Koramangala', location: 'Koramangala, Bangalore', price: 35000, type: 'Apartment', bedrooms: 3, bathrooms: 3, area: 1800, rating: 4.8, image: '', amenities: ['Parking', 'Gym', 'Pool', 'Clubhouse'], description: 'Premium 3BHK with modern interiors and top-notch facilities.' },
  { id: generateId(), title: 'Independent House in JP Nagar', location: 'JP Nagar, Bangalore', price: 25000, type: 'House', bedrooms: 2, bathrooms: 2, area: 1500, rating: 4.3, image: '', amenities: ['Parking', 'Garden', 'Security'], description: 'Beautiful independent house with garden in a quiet locality.' },
  { id: generateId(), title: 'Studio Apartment in HSR Layout', location: 'HSR Layout, Bangalore', price: 9500, type: 'Studio', bedrooms: 1, bathrooms: 1, area: 450, rating: 4.0, image: '', amenities: ['Security', 'Power Backup'], description: 'Compact studio ideal for students and young professionals.' },
  { id: generateId(), title: '3BHK Villa in Electronic City', location: 'Electronic City, Bangalore', price: 22000, type: 'Villa', bedrooms: 3, bathrooms: 3, area: 2000, rating: 4.6, image: '', amenities: ['Parking', 'Garden', 'Pool', 'Gym'], description: 'Luxurious villa with modern amenities near major tech parks.' },
]

export const mockServiceProviders: ServiceProvider[] = [
  { id: generateId(), name: 'Agarwal Packers & Movers', category: 'Packers', rating: 4.5, price: 25000, description: 'Professional packing and moving services with 20+ years experience.', availability: 'Available', reviews: 1234 },
  { id: generateId(), name: 'SafeMove Logistics', category: 'Movers', rating: 4.3, price: 18000, description: 'Reliable moving solutions with real-time tracking.', availability: 'Available', reviews: 856 },
  { id: generateId(), name: 'StoreEase India', category: 'Storage', rating: 4.4, price: 5000, description: 'Secure storage facilities with climate-controlled units.', availability: 'Limited', reviews: 567 },
  { id: generateId(), name: 'Urban Company Cleaning', category: 'Cleaning', rating: 4.6, price: 2999, description: 'Deep cleaning and sanitization for your new home.', availability: 'Available', reviews: 2345 },
  { id: generateId(), name: 'The Professionals Packers', category: 'Packers', rating: 4.2, price: 22000, description: 'End-to-end packing solutions with insurance coverage.', availability: 'Available', reviews: 678 },
  { id: generateId(), name: 'RapidMove Express', category: 'Movers', rating: 4.1, price: 15000, description: 'Fast and affordable moving within the city.', availability: 'Available', reviews: 432 },
  { id: generateId(), name: 'SafeStorage Solutions', category: 'Storage', rating: 4.5, price: 6000, description: 'Warehouse storage with 24/7 CCTV surveillance.', availability: 'Available', reviews: 789 },
  { id: generateId(), name: 'Sparkle Clean Services', category: 'Cleaning', rating: 4.3, price: 2499, description: 'Eco-friendly cleaning services for homes and offices.', availability: 'Available', reviews: 1112 },
]

export const mockUtilities: Utility[] = [
  { id: generateId(), type: 'Electricity', provider: 'BESCOM', status: 'active', accountNo: 'BES-2024-78901', monthlyCharge: 1500 },
  { id: generateId(), type: 'Water', provider: 'BWSSB', status: 'applied', accountNo: 'BWS-45678', monthlyCharge: 500 },
  { id: generateId(), type: 'Gas', provider: 'HP Gas', status: 'pending', accountNo: 'HP-98765', monthlyCharge: 800 },
  { id: generateId(), type: 'Internet', provider: 'ACT Fibernet', status: 'pending', accountNo: '', monthlyCharge: 799 },
]

export const mockJobs: Job[] = [
  { id: generateId(), title: 'Senior Software Engineer', company: 'Microsoft', location: 'Bangalore', salary: '₹30L/yr', type: 'Full-time', description: 'Join our Azure team building next-gen cloud solutions.', logo: '', postedAt: '2 days ago', saved: false },
  { id: generateId(), title: 'Product Manager', company: 'Flipkart', location: 'Bangalore', salary: '₹25L/yr', type: 'Full-time', description: 'Drive product strategy for our e-commerce platform.', logo: '', postedAt: '1 week ago', saved: true },
  { id: generateId(), title: 'UX Designer', company: 'Swiggy', location: 'Bangalore', salary: '₹20L/yr', type: 'Full-time', description: 'Design delightful food delivery experiences.', logo: '', postedAt: '3 days ago', saved: false },
  { id: generateId(), title: 'Data Analyst', company: 'Amazon', location: 'Bangalore', salary: '₹22L/yr', type: 'Full-time', description: 'Analyze data to drive business decisions.', logo: '', postedAt: '5 days ago', saved: false },
  { id: generateId(), title: 'DevOps Engineer', company: 'Google', location: 'Bangalore', salary: '₹35L/yr', type: 'Full-time', description: 'Manage infrastructure at global scale.', logo: '', postedAt: '1 day ago', saved: true },
  { id: generateId(), title: 'Marketing Lead', company: 'Byju\'s', location: 'Bangalore', salary: '₹18L/yr', type: 'Full-time', description: 'Lead marketing campaigns for edtech platform.', logo: '', postedAt: '2 weeks ago', saved: false },
  { id: generateId(), title: 'Frontend Developer', company: 'Razorpay', location: 'Bangalore', salary: '₹24L/yr', type: 'Full-time', description: 'Build beautiful payment experiences.', logo: '', postedAt: '4 days ago', saved: false },
  { id: generateId(), title: 'HR Manager', company: 'Infosys', location: 'Bangalore', salary: '₹15L/yr', type: 'Full-time', description: 'Manage talent acquisition and employee relations.', logo: '', postedAt: '1 week ago', saved: false },
]

export const mockExpenses: Expense[] = [
  { id: generateId(), category: 'Housing', amount: 18000, date: '2026-08-01' },
  { id: generateId(), category: 'Moving', amount: 25000, date: '2026-08-01' },
  { id: generateId(), category: 'Utilities', amount: 3599, date: '2026-08-10' },
  { id: generateId(), category: 'Food', amount: 8000, date: '2026-08-01' },
  { id: generateId(), category: 'Miscellaneous', amount: 12000, date: '2026-08-05' },
]

export const mockDocuments: Document[] = [
  { id: generateId(), name: 'Aadhaar Card.pdf', type: 'pdf', size: '2.4 MB', uploadedAt: '2026-06-01', url: '#' },
  { id: generateId(), name: 'PAN Card.jpg', type: 'jpg', size: '1.1 MB', uploadedAt: '2026-06-01', url: '#' },
  { id: generateId(), name: 'Rental Agreement.pdf', type: 'pdf', size: '4.8 MB', uploadedAt: '2026-07-15', url: '#' },
  { id: generateId(), name: 'Salary Slips.pdf', type: 'pdf', size: '3.2 MB', uploadedAt: '2026-07-20', url: '#' },
  { id: generateId(), name: 'Moving Insurance.pdf', type: 'pdf', size: '1.8 MB', uploadedAt: '2026-07-25', url: '#' },
]

export const mockPosts: CommunityPost[] = [
  { id: generateId(), author: 'Priya Patel', avatar: '', content: 'Just moved to Bangalore from Delhi. Looking for good vegetarian restaurants near Whitefield! Any recommendations? 🍛', likes: 24, comments: [
    { id: generateId(), author: 'Arun Kumar', avatar: '', content: 'Check out Anand Sagar in Brookefield!', timestamp: '2026-06-20T10:30:00' },
    { id: generateId(), author: 'Sneha Reddy', avatar: '', content: 'Welcome to Bangalore! Try Govindas in HSR Layout.', timestamp: '2026-06-20T11:15:00' },
  ], shares: 5, timestamp: '2026-06-20T09:00:00' },
  { id: generateId(), author: 'Vikram Singh', avatar: '', content: 'Tip: Update your Aadhaar address online through UIDAI portal. Only takes 10 minutes and no documents needed if you have a valid address proof.', likes: 156, comments: [
    { id: generateId(), author: 'Meera Joshi', avatar: '', content: 'Thanks for the tip! Just did mine.', timestamp: '2026-06-19T14:00:00' },
  ], shares: 34, timestamp: '2026-06-19T12:00:00' },
  { id: generateId(), author: 'Ananya Gupta', avatar: '', content: 'Found the perfect apartment in Koramangala! 2BHK for ₹22K. DM me for broker reference! 😊', likes: 89, comments: [
    { id: generateId(), author: 'Rohit Verma', avatar: '', content: 'Great deal! Which complex?', timestamp: '2026-06-18T16:00:00' },
    { id: generateId(), author: 'Ananya Gupta', avatar: '', content: 'Green Glen Layout', timestamp: '2026-06-18T16:30:00' },
  ], shares: 12, timestamp: '2026-06-18T15:00:00' },
  { id: generateId(), author: 'Rajesh Kumar', avatar: '', content: 'Anyone used Agarwal Packers recently? How was your experience? Moving from Mumbai to Pune next month.', likes: 45, comments: [], shares: 3, timestamp: '2026-06-17T10:00:00' },
  { id: generateId(), author: 'Divya Sharma', avatar: '', content: 'Bangalore relocation meetup this Sunday at Indiranagar! Come network with fellow newcomers. 🎉', likes: 67, comments: [
    { id: generateId(), author: 'Karthik Nair', avatar: '', content: 'Ill be there!', timestamp: '2026-06-16T18:00:00' },
    { id: generateId(), author: 'Neha Agarwal', avatar: '', content: 'Count me in!', timestamp: '2026-06-16T19:00:00' },
  ], shares: 23, timestamp: '2026-06-16T14:00:00' },
]

export const mockNotifications: Notification[] = [
  { id: generateId(), type: 'housing', title: 'New Property Listed', message: '2BHK in Whitefield listed at ₹15,000', read: false, timestamp: '2026-06-21T08:00:00' },
  { id: generateId(), type: 'planner', title: 'Task Due Soon', message: 'Schedule movers by August 1st', read: false, timestamp: '2026-06-21T07:00:00' },
  { id: generateId(), type: 'utility', title: 'Gas Connection Update', message: 'HP Gas application is being processed', read: false, timestamp: '2026-06-20T16:00:00' },
  { id: generateId(), type: 'job', title: 'New Job Match', message: 'Senior Engineer role at Google matches your profile', read: true, timestamp: '2026-06-20T10:00:00' },
  { id: generateId(), type: 'community', title: 'New Comment', message: 'Arun Kumar commented on your post', read: true, timestamp: '2026-06-19T14:00:00' },
  { id: generateId(), type: 'housing', title: 'Price Drop', message: 'Koramangala 3BHK now at ₹32,000', read: true, timestamp: '2026-06-18T09:00:00' },
]

export const mockCities: CityData[] = [
  { name: 'Bangalore', costOfLiving: 75, housingAvg: 18000, transportScore: 65, safetyScore: 72, employmentRate: 88, description: 'India\'s Silicon Valley with vibrant startup culture and pleasant weather.' },
  { name: 'Mumbai', costOfLiving: 92, housingAvg: 35000, transportScore: 70, safetyScore: 68, employmentRate: 85, description: 'Financial capital with endless opportunities and fast-paced lifestyle.' },
  { name: 'Pune', costOfLiving: 68, housingAvg: 15000, transportScore: 62, safetyScore: 78, employmentRate: 80, description: 'Education and IT hub with rich cultural heritage.' },
  { name: 'Hyderabad', costOfLiving: 70, housingAvg: 16000, transportScore: 68, safetyScore: 82, employmentRate: 83, description: 'Growing tech hub with affordable living and great food.' },
  { name: 'Delhi NCR', costOfLiving: 85, housingAvg: 28000, transportScore: 75, safetyScore: 60, employmentRate: 82, description: 'National capital region with diverse opportunities and rich history.' },
  { name: 'Chennai', costOfLiving: 65, housingAvg: 14000, transportScore: 72, safetyScore: 80, employmentRate: 78, description: 'Automotive and IT hub with strong cultural roots.' },
  { name: 'Kolkata', costOfLiving: 55, housingAvg: 10000, transportScore: 60, safetyScore: 70, employmentRate: 72, description: 'City of Joy with affordable living and rich intellectual heritage.' },
  { name: 'Ahmedabad', costOfLiving: 58, housingAvg: 12000, transportScore: 66, safetyScore: 85, employmentRate: 76, description: 'Growing economic hub with excellent infrastructure and safety.' },
]

export const mockChatResponses: Record<string, string> = {
  'moving checklist': 'Here\'s your essential moving checklist: 1) Find housing 2 weeks before move 2) Book movers 1 week ahead 3) Transfer utilities 3 days before 4) Pack essentials separately 5) Update address on all documents 6) Notify bank and insurance 7) Set up internet at new place before arrival.',
  'budget': 'For a typical relocation to Bangalore: Rent (₹15-25K for 2BHK), Security deposit (₹30-50K), Moving costs (₹15-30K), Utility setup (₹3-5K), Initial groceries (₹5-8K). I recommend keeping a buffer of ₹50-75K for unexpected expenses.',
  'housing': 'Popular affordable areas in Bangalore: Electronic City (₹8-12K for 1BHK), HSR Layout (₹12-18K), Whitefield (₹10-15K), JP Nagar (₹14-20K). For premium living: Indiranagar (₹20-30K), Koramangala (₹18-28K), Sadashivanagar (₹30K+).',
  'safety': 'Safest areas in Bangalore: JP Nagar (Score: 8.5/10), Sadashivanagar (8.3/10), Indiranagar (8.0/10), Koramangala (7.8/10), HSR Layout (7.5/10). General tips: Choose gated communities, check street lighting, and connect with local community groups.',
  'schools': 'Top schools in Bangalore: 1) National Public School (Multiple branches) 2) Delhi Public School - ₹2-4L/yr 3) Inventure Academy - ₹3-6L/yr 4) Greenwood High - ₹2-5L/yr 5) Canadian International School - ₹5-10L/yr.',
  'transport': 'Bangalore transport options: BMTC buses (₹10-50 per trip), Metro (₹10-60, covers major routes), Auto-rickshaws (₹25 minimum), Ola/Uber (₹100-300 within main areas). Consider living near metro stations for convenience.',
  'hello': 'Hello! I\'m your AI relocation assistant. I can help you with moving checklists, budget planning, neighborhood recommendations, document updates, and more. What would you like to know?',
  'default': 'I can help you with: relocation checklists, budget planning, neighborhood recommendations, safety information, school options, transport guides, document updates, and local tips. What specifically would you like to know about your move?',
}
