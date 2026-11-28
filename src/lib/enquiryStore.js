/* ============================================================
   ENQUIRY STORE — LocalStorage Persistence & Supabase Sync
   ============================================================ */
import { supabase } from './supabaseClient';

const INITIAL_ENQUIRIES = [
  {
    id: 'enq-001',
    type: 'contact',
    name: 'Karthik Raja',
    email: 'karthik.raja@outlook.com',
    phone: '9845012345',
    message: 'I am planning to construct a luxury independent duplex house in Madurai. Please call me back to schedule a site consultation.',
    date: new Date(Date.now() - 3600000 * 24 * 3).toLocaleString('en-IN'), // 3 days ago
    status: 'Pending'
  },
  {
    id: 'enq-002',
    type: 'career',
    name: 'Anjali Sharma',
    email: 'anjali.sharma@gmail.com',
    phone: '7540019283',
    position: 'Lead Architect',
    message: 'Applying for the Lead Architect opening. I have 6 years of experience in designing premium residential villas.',
    date: new Date(Date.now() - 3600000 * 24 * 1.5).toLocaleString('en-IN'), // 1.5 days ago
    status: 'Reviewed'
  },
  {
    id: 'enq-003',
    type: 'consultancy',
    name: 'Madan Kumar',
    email: 'madankumar@gmail.com',
    phone: '9123456789',
    projectType: 'commercial',
    location: 'Bypass Road, Madurai',
    budget: '50 Lakhs - 1 Crore',
    message: 'Need consulting regarding standard approvals, structural blueprint integrity, and budget estimations for a commercial showroom.',
    date: new Date(Date.now() - 3600000 * 4).toLocaleString('en-IN'), // 4 hours ago
    status: 'Contacted'
  }
];

export const getEnquiries = () => {
  const saved = localStorage.getItem('admin_enquiries');
  if (!saved) {
    localStorage.setItem('admin_enquiries', JSON.stringify(INITIAL_ENQUIRIES));
    return INITIAL_ENQUIRIES;
  }
  return JSON.parse(saved);
};

export const saveEnquiries = (enquiries) => {
  localStorage.setItem('admin_enquiries', JSON.stringify(enquiries));
};

export const addEnquiry = async (enquiry) => {
  const list = getEnquiries();
  const newEnq = {
    id: `enq-${Date.now()}`,
    status: 'Pending',
    date: new Date().toLocaleString('en-IN'),
    ...enquiry
  };
  list.unshift(newEnq);
  saveEnquiries(list);

  // Attempt to sync with Supabase cloud database if enquiries table exists
  try {
    await supabase.from('enquiries').insert({
      id_str: newEnq.id,
      type: newEnq.type || 'contact',
      name: newEnq.name || '',
      email: newEnq.email || '',
      phone: newEnq.phone || '',
      position: newEnq.position || null,
      project_type: newEnq.projectType || null,
      location: newEnq.location || null,
      budget: newEnq.budget || null,
      message: newEnq.message || '',
      status: 'Pending'
    });
  } catch (err) {
    console.debug('Enquiry cloud sync notice:', err);
  }

  return newEnq;
};

export const fetchRemoteEnquiries = async () => {
  try {
    const { data, error } = await supabase
      .from('enquiries')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error && data && data.length > 0) {
      const transformed = data.map(row => ({
        id: row.id_str || `enq-${row.id}`,
        type: row.type || 'contact',
        name: row.name || 'Anonymous',
        email: row.email || '',
        phone: row.phone || '',
        position: row.position || null,
        projectType: row.project_type || null,
        location: row.location || null,
        budget: row.budget || null,
        message: row.message || '',
        date: row.created_at ? new Date(row.created_at).toLocaleString('en-IN') : new Date().toLocaleString('en-IN'),
        status: row.status || 'Pending'
      }));
      saveEnquiries(transformed);
      return transformed;
    }
  } catch (err) {
    console.debug('Using local enquiries cache:', err);
  }
  return getEnquiries();
};
