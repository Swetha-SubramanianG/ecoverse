export const roles = ['Student', 'Teacher', 'School Administrator', 'NGO Coordinator', 'Government Officer', 'Parent'];

export const demoUsers = [
  { id: 'stu-1', name: 'Aarav Sharma', email: 'student@ecoverse.in', password: 'password123', role: 'Student', school: 'Green Valley Public School', avatar: 'AS' },
  { id: 'tea-1', name: 'Meera Iyer', email: 'teacher@ecoverse.in', password: 'password123', role: 'Teacher', school: 'Green Valley Public School', avatar: 'MI' },
  { id: 'adm-1', name: 'Rohan Menon', email: 'school@ecoverse.in', password: 'password123', role: 'School Administrator', school: 'Green Valley Public School', avatar: 'RM' },
  { id: 'ngo-1', name: 'Nisha Verma', email: 'ngo@ecoverse.in', password: 'password123', role: 'NGO Coordinator', school: 'EarthCare Foundation', avatar: 'NV' },
  { id: 'gov-1', name: 'Kavya Rao', email: 'gov@ecoverse.in', password: 'password123', role: 'Government Officer', school: 'State Sustainability Cell', avatar: 'KR' },
  { id: 'par-1', name: 'Priya Sharma', email: 'parent@ecoverse.in', password: 'password123', role: 'Parent', school: 'Aarav Family', avatar: 'PS' }
];

export const stats = [
  { label: 'XP', value: '12,840', delta: '+18%', color: 'bg-green-500' },
  { label: 'Carbon Saved', value: '428 kg', delta: '+42 kg', color: 'bg-sky-500' },
  { label: 'Trees Planted', value: '96', delta: '+11', color: 'bg-emerald-500' },
  { label: 'Plastic Reduced', value: '311 kg', delta: '+23 kg', color: 'bg-yellow-400' }
];

export const modules = [
  { title: 'Climate Change', progress: 84, difficulty: 'Intermediate', image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80', topics: ['Greenhouse effect', 'Mitigation', 'Adaptation'] },
  { title: 'Water Conservation', progress: 68, difficulty: 'Beginner', image: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=800&q=80', topics: ['Rainwater', 'Greywater', 'Watersheds'] },
  { title: 'Plastic Waste', progress: 52, difficulty: 'Beginner', image: 'https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?auto=format&fit=crop&w=800&q=80', topics: ['Refuse', 'Reuse', 'Recycling'] },
  { title: 'Renewable Energy', progress: 36, difficulty: 'Advanced', image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=800&q=80', topics: ['Solar', 'Wind', 'Microgrids'] },
  { title: 'Biodiversity', progress: 74, difficulty: 'Intermediate', image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=800&q=80', topics: ['Habitats', 'Food webs', 'Conservation'] },
  { title: 'SDG Goals', progress: 45, difficulty: 'Intermediate', image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=800&q=80', topics: ['SDG 6', 'SDG 11', 'SDG 13'] }
];

export const challenges = [
  { title: 'Plant a Tree', xp: 350, status: 'Teacher Review', proof: '2 photos uploaded', impact: '21 kg CO2/year' },
  { title: 'Cycle Instead of Bike', xp: 140, status: 'Approved', proof: 'GPS route verified', impact: '3.2 kg CO2 saved' },
  { title: 'Segregate Waste', xp: 220, status: 'Open', proof: 'Upload before/after', impact: '8 kg landfill avoided' },
  { title: 'Save Electricity', xp: 180, status: 'Open', proof: 'Meter photo required', impact: '12 kWh saved' }
];

export const leaderboards = [
  { rank: 1, name: 'Green Valley Public School', score: 92840, badge: 'State Champion' },
  { rank: 2, name: 'Nalanda STEM Academy', score: 87210, badge: 'District Winner' },
  { rank: 3, name: 'Riverdale College', score: 84690, badge: 'Carbon Saver' },
  { rank: 4, name: 'Sunrise Model School', score: 80120, badge: 'Tree Guardian' }
];

export const activities = [
  { user: 'Aarav Sharma', action: 'completed Climate Change quiz', time: '12 min ago', xp: 90 },
  { user: 'Diya Patel', action: 'submitted street cleanup proof', time: '34 min ago', xp: 250 },
  { user: 'Kabir Khan', action: 'earned Water Hero badge', time: '1 hr ago', xp: 120 },
  { user: 'Anika Bose', action: 'joined district eco battle', time: '2 hrs ago', xp: 60 }
];

export const quizQuestions = [
  { q: 'Which activity has the lowest carbon footprint for a 3 km commute?', options: ['Private car', 'Motorbike', 'Cycle', 'Auto rickshaw'], answer: 'Cycle' },
  { q: 'What is the most effective first step in waste management?', options: ['Burning', 'Segregation at source', 'Landfill mixing', 'Single-use bags'], answer: 'Segregation at source' },
  { q: 'Which SDG directly focuses on climate action?', options: ['SDG 3', 'SDG 7', 'SDG 13', 'SDG 16'], answer: 'SDG 13' }
];

export const dashboardCopy = {
  Student: ['Today Missions', 'Weekly Challenge', 'Achievements', 'Coins Wallet'],
  Teacher: ['Student Review Queue', 'Create Quiz', 'Assign Challenge', 'Class Reports'],
  'School Administrator': ['School Rankings', 'Department Analytics', 'Event Calendar', 'Award Nominations'],
  'NGO Coordinator': ['Campaign Builder', 'Volunteer Teams', 'Plantation Events', 'Waste Drives'],
  'Government Officer': ['District Analytics', 'State Heatmap', 'School Comparison', 'Carbon Reports'],
  Parent: ['Child Progress', 'Home Eco Tasks', 'Certificate Vault', 'Wellbeing Insights']
};
