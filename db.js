/**
 * Database client wrapper for NGO Volunteer Connect.
 * Supports a "Mock Mode" (using localStorage) and a "Supabase Mode" (using the Supabase CDN client).
 * Users can configure Supabase keys in-app or they will default to Mock Mode.
 */

// Safe localStorage wrapper (falls back to memory if storage is restricted in file:// or private modes)
const storage = {
  memory: {},
  getItem(key) {
    try {
      return localStorage.getItem(key);
    } catch (e) {
      console.warn(`localStorage.getItem blocked for key ${key}, using memory fallback`, e);
      return this.memory[key] || null;
    }
  },
  setItem(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (e) {
      console.warn(`localStorage.setItem blocked for key ${key}, using memory fallback`, e);
      this.memory[key] = value;
    }
  },
  removeItem(key) {
    try {
      localStorage.removeItem(key);
    } catch (e) {
      console.warn(`localStorage.removeItem blocked for key ${key}, using memory fallback`, e);
      delete this.memory[key];
    }
  }
};
window.storage = storage;

// Keys for localStorage config
const STORAGE_KEYS = {
  SUPABASE_URL: 'ngo_connect_supabase_url',
  SUPABASE_KEY: 'ngo_connect_supabase_key',
  MOCK_DB: 'ngo_connect_mock_db',
  CURRENT_USER: 'ngo_connect_current_user'
};

// Default Mock Database State
const DEFAULT_MOCK_DB = {
  users: [
    {
      id: 'ngo-user-1',
      email: 'contact@greenearth.org',
      password: 'password123',
      fullName: 'GreenEarth Association',
      role: 'ngo'
    },
    {
      id: 'ngo-user-2',
      email: 'info@tech4all.org',
      password: 'password123',
      fullName: 'Tech4All Foundation',
      role: 'ngo'
    },
    {
      id: 'volunteer-user-1',
      email: 'jane.doe@gmail.com',
      password: 'password123',
      fullName: 'Jane Doe',
      role: 'volunteer',
      skills: 'Web development, tutoring, graphic design'
    }
  ],
  opportunities: [
    {
      id: 'opp-1',
      ngoId: 'ngo-user-1',
      ngoName: 'GreenEarth Association',
      title: 'Community Garden Planting',
      description: 'Help us plant local vegetables and flowers to rebuild our neighborhood community garden. Bring gloves and energy!',
      location: 'Lincoln Park, Chicago, IL',
      type: 'in-person',
      date: '2026-06-15',
      createdAt: '2026-06-01'
    },
    {
      id: 'opp-2',
      ngoId: 'ngo-user-2',
      ngoName: 'Tech4All Foundation',
      title: 'Virtual Coding Tutor',
      description: 'Teach basic HTML/CSS to high school students online. Commitment is 2 hours per week on Zoom.',
      location: 'Remote',
      type: 'remote',
      date: '2026-06-20',
      createdAt: '2026-06-02'
    },
    {
      id: 'opp-3',
      ngoId: 'ngo-user-1',
      ngoName: 'GreenEarth Association',
      title: 'Eco-Trail Cleanup Day',
      description: 'Join us for a morning of trash cleanup along the beautiful north trail. Snacks and water provided.',
      location: 'Starved Rock State Park, IL',
      type: 'in-person',
      date: '2026-06-25',
      createdAt: '2026-06-03'
    },
    {
      id: 'opp-4',
      ngoId: 'ngo-user-2',
      ngoName: 'Tech4All Foundation',
      title: 'Digital Literacy Workshop',
      description: 'Assist seniors in learning how to navigate smartphones, send emails, and use video calls.',
      location: 'Community Center, Evanston, IL',
      type: 'hybrid',
      date: '2026-06-28',
      createdAt: '2026-06-04'
    }
  ],
  signups: [
    {
      id: 'signup-1',
      opportunityId: 'opp-2',
      volunteerId: 'volunteer-user-1',
      volunteerName: 'Jane Doe',
      volunteerEmail: 'jane.doe@gmail.com',
      status: 'approved',
      createdAt: '2026-06-03'
    }
  ]
};

// Initialize Mock DB if empty
if (!storage.getItem(STORAGE_KEYS.MOCK_DB)) {
  storage.setItem(STORAGE_KEYS.MOCK_DB, JSON.stringify(DEFAULT_MOCK_DB));
}

// Helper to get and set mock data
function getMockData() {
  try {
    const data = storage.getItem(STORAGE_KEYS.MOCK_DB);
    if (!data) return DEFAULT_MOCK_DB;
    return JSON.parse(data);
  } catch (e) {
    console.error('Failed to parse mock database, resetting...', e);
    storage.setItem(STORAGE_KEYS.MOCK_DB, JSON.stringify(DEFAULT_MOCK_DB));
    return DEFAULT_MOCK_DB;
  }
}

function saveMockData(data) {
  storage.setItem(STORAGE_KEYS.MOCK_DB, JSON.stringify(data));
}

// Generate unique ID
function generateId() {
  return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
}

// Check configuration
const config = {
  supabaseUrl: storage.getItem(STORAGE_KEYS.SUPABASE_URL) || '',
  supabaseKey: storage.getItem(STORAGE_KEYS.SUPABASE_KEY) || '',
  isMock: !storage.getItem(STORAGE_KEYS.SUPABASE_URL) || !storage.getItem(STORAGE_KEYS.SUPABASE_KEY)
};

// Create Supabase Client if possible
let supabaseClient = null;
if (!config.isMock && window.supabase) {
  try {
    supabaseClient = window.supabaseClient.createClient(config.supabaseUrl, config.supabaseKey);
  } catch (e) {
    console.error('Failed to initialize Supabase client:', e);
    config.isMock = true;
  }
} else if (!config.isMock && !window.supabase) {
  console.warn('Supabase SDK not loaded yet. Falling back to mock.');
  config.isMock = true;
}

// Database Service Interface
const db = {
  // Save credentials and reload
  saveConfig(url, key) {
    if (url && key) {
      storage.setItem(STORAGE_KEYS.SUPABASE_URL, url);
      storage.setItem(STORAGE_KEYS.SUPABASE_KEY, key);
    } else {
      storage.removeItem(STORAGE_KEYS.SUPABASE_URL);
      storage.removeItem(STORAGE_KEYS.SUPABASE_KEY);
    }
    window.location.reload();
  },

  // Auth Operations
  auth: {
    async signUp(email, password, fullName, role, skills = '') {
      if (config.isMock) {
        const data = getMockData();
        if (data.users.find(u => u.email === email)) {
          throw new Error('User already exists');
        }
        const newUser = { id: generateId(), email, password, fullName, role, skills };
        data.users.push(newUser);
        saveMockData(data);
        
        // Log in user
        const sessionUser = { id: newUser.id, email: newUser.email, fullName: newUser.fullName, role: newUser.role, skills: newUser.skills };
        storage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(sessionUser));
        return sessionUser;
      } else {
        // Supabase Auth SignUp
        const { data: authData, error: authError } = await supabaseClient.auth.signUp({
          email,
          password,
          options: {
            data: {
              full_name: fullName,
              role: role
            }
          }
        });

        if (authError) throw authError;
        
        // Create user profile in profiles table
        const { error: profileError } = await supabase
          .from('profiles')
          .insert({
            id: authData.user.id,
            full_name: fullName,
            role: role,
            skills: role === 'volunteer' ? skills : null
          });
        
        if (profileError) throw profileError;

        const sessionUser = { id: authData.user.id, email, fullName, role, skills };
        storage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(sessionUser));
        return sessionUser;
      }
    },

    async signIn(email, password) {
      if (config.isMock) {
        const data = getMockData();
        const user = data.users.find(u => u.email === email && u.password === password);
        if (!user) {
          throw new Error('Invalid email or password');
        }
        const sessionUser = { id: user.id, email: user.email, fullName: user.fullName, role: user.role, skills: user.skills || '' };
        storage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(sessionUser));
        return sessionUser;
      } else {
        const { data: authData, error: authError } = await supabaseClient.auth.signInWithPassword({
          email,
          password
        });
        if (authError) throw authError;

        // Fetch additional profile data
        const { data: profileData, error: profileError } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', authData.user.id)
          .single();

        if (profileError) throw profileError;

        const sessionUser = {
          id: authData.user.id,
          email: authData.user.email,
          fullName: profileData.full_name,
          role: profileData.role,
          skills: profileData.skills || ''
        };
        storage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(sessionUser));
        return sessionUser;
      }
    },

    async signOut() {
      storage.removeItem(STORAGE_KEYS.CURRENT_USER);
      if (!config.isMock) {
        await supabaseClient.auth.signOut();
      }
      return true;
    },

    getCurrentUser() {
      try {
        const user = storage.getItem(STORAGE_KEYS.CURRENT_USER);
        return user ? JSON.parse(user) : null;
      } catch (e) {
        console.error('Failed to parse current user:', e);
        storage.removeItem(STORAGE_KEYS.CURRENT_USER);
        return null;
      }
    }
  },

  // Opportunity Operations
  opportunities: {
    async list() {
      if (config.isMock) {
        const data = getMockData();
        return [...data.opportunities].reverse(); // newest first
      } else {
        const { data: opps, error } = await supabase
          .from('opportunities')
          .select(`
            id,
            title,
            description,
            location,
            type,
            date,
            created_at,
            ngo_id,
            profiles:ngo_id (full_name)
          `)
          .order('created_at', { ascending: false });
        
        if (error) throw error;
        
        // Map fields to match standard format
        return opps.map(opp => ({
          id: opp.id,
          ngoId: opp.ngo_id,
          ngoName: opp.profiles?.full_name || 'Unknown NGO',
          title: opp.title,
          description: opp.description,
          location: opp.location,
          type: opp.type,
          date: opp.date,
          createdAt: opp.created_at
        }));
      }
    },

    async create(title, description, location, type, date) {
      const currentUser = db.auth.getCurrentUser();
      if (!currentUser || currentUser.role !== 'ngo') {
        throw new Error('Unauthorized: Only NGOs can post opportunities');
      }

      if (config.isMock) {
        const data = getMockData();
        const newOpp = {
          id: generateId(),
          ngoId: currentUser.id,
          ngoName: currentUser.fullName,
          title,
          description,
          location,
          type,
          date,
          createdAt: new Date().toISOString().split('T')[0]
        };
        data.opportunities.push(newOpp);
        saveMockData(data);
        return newOpp;
      } else {
        const { data: newOpp, error } = await supabase
          .from('opportunities')
          .insert({
            ngo_id: currentUser.id,
            title,
            description,
            location,
            type,
            date
          })
          .select()
          .single();

        if (error) throw error;
        return newOpp;
      }
    },

    async delete(id) {
      const currentUser = db.auth.getCurrentUser();
      if (!currentUser || currentUser.role !== 'ngo') {
        throw new Error('Unauthorized');
      }

      if (config.isMock) {
        const data = getMockData();
        // Check ownership
        const opp = data.opportunities.find(o => o.id === id);
        if (!opp) throw new Error('Opportunity not found');
        if (opp.ngoId !== currentUser.id) throw new Error('Unauthorized');

        data.opportunities = data.opportunities.filter(o => o.id !== id);
        // Clean up signups
        data.signups = data.signups.filter(s => s.opportunityId !== id);
        saveMockData(data);
        return true;
      } else {
        const { error } = await supabase
          .from('opportunities')
          .delete()
          .eq('id', id)
          .eq('ngo_id', currentUser.id);

        if (error) throw error;
        return true;
      }
    }
  },

  // Signup Operations
  signups: {
    async create(opportunityId) {
      const currentUser = db.auth.getCurrentUser();
      if (!currentUser || currentUser.role !== 'volunteer') {
        throw new Error('Unauthorized: Only volunteers can sign up');
      }

      if (config.isMock) {
        const data = getMockData();
        
        // Check if already signed up
        const existing = data.signups.find(s => s.opportunityId === opportunityId && s.volunteerId === currentUser.id);
        if (existing) {
          throw new Error('You have already signed up for this opportunity');
        }

        const newSignup = {
          id: generateId(),
          opportunityId,
          volunteerId: currentUser.id,
          volunteerName: currentUser.fullName,
          volunteerEmail: currentUser.email,
          status: 'pending',
          createdAt: new Date().toISOString().split('T')[0]
        };
        
        data.signups.push(newSignup);
        saveMockData(data);
        return newSignup;
      } else {
        const { data: newSignup, error } = await supabase
          .from('signups')
          .insert({
            opportunity_id: opportunityId,
            volunteer_id: currentUser.id,
            status: 'pending'
          })
          .select()
          .single();

        if (error) {
          if (error.code === '23505') { // unique violation
            throw new Error('You have already signed up for this opportunity');
          }
          throw error;
        }
        return newSignup;
      }
    },

    async listForVolunteer(volunteerId) {
      if (config.isMock) {
        const data = getMockData();
        return data.signups
          .filter(s => s.volunteerId === volunteerId)
          .map(s => {
            const opp = data.opportunities.find(o => o.id === s.opportunityId);
            return {
              ...s,
              opportunityTitle: opp ? opp.title : 'Deleted Opportunity',
              ngoName: opp ? opp.ngoName : 'Deleted NGO',
              date: opp ? opp.date : '',
              location: opp ? opp.location : '',
              type: opp ? opp.type : ''
            };
          });
      } else {
        const { data: list, error } = await supabase
          .from('signups')
          .select(`
            id,
            status,
            created_at,
            opportunity:opportunity_id (
              title,
              date,
              location,
              type,
              profiles:ngo_id (full_name)
            )
          `)
          .eq('volunteer_id', volunteerId);

        if (error) throw error;
        return list.map(item => ({
          id: item.id,
          status: item.status,
          createdAt: item.created_at,
          opportunityTitle: item.opportunity?.title || 'Deleted Opportunity',
          ngoName: item.opportunity?.profiles?.full_name || 'Deleted NGO',
          date: item.opportunity?.date || '',
          location: item.opportunity?.location || '',
          type: item.opportunity?.type || ''
        }));
      }
    },

    async listForNgo(ngoId) {
      if (config.isMock) {
        const data = getMockData();
        // Get all opportunities owned by this NGO
        const myOppIds = data.opportunities.filter(o => o.ngoId === ngoId).map(o => o.id);
        
        return data.signups
          .filter(s => myOppIds.includes(s.opportunityId))
          .map(s => {
            const opp = data.opportunities.find(o => o.id === s.opportunityId);
            return {
              ...s,
              opportunityTitle: opp ? opp.title : 'Deleted Opportunity'
            };
          });
      } else {
        // Query signups joining opportunities where ngo_id matches
        const { data: list, error } = await supabase
          .from('signups')
          .select(`
            id,
            status,
            created_at,
            volunteer:volunteer_id (
              id,
              full_name,
              email,
              skills
            ),
            opportunity:opportunity_id (
              id,
              title,
              ngo_id
            )
          `)
          .eq('opportunity.ngo_id', ngoId);

        if (error) throw error;

        // Since postgrest filters nested relationships but keeps parent nodes,
        // we filter out signups where the joined opportunity is null (not belonging to this NGO)
        return list
          .filter(item => item.opportunity !== null)
          .map(item => ({
            id: item.id,
            opportunityId: item.opportunity.id,
            opportunityTitle: item.opportunity.title,
            volunteerId: item.volunteer.id,
            volunteerName: item.volunteer.full_name,
            volunteerEmail: item.volunteer.email,
            skills: item.volunteer.skills || 'No skills listed',
            status: item.status,
            createdAt: item.created_at
          }));
      }
    },

    async updateStatus(signupId, status) {
      const currentUser = db.auth.getCurrentUser();
      if (!currentUser || currentUser.role !== 'ngo') {
        throw new Error('Unauthorized');
      }

      if (config.isMock) {
        const data = getMockData();
        const signup = data.signups.find(s => s.id === signupId);
        if (!signup) throw new Error('Registration not found');
        
        // Verify NGO owns the corresponding opportunity
        const opp = data.opportunities.find(o => o.id === signup.opportunityId);
        if (!opp || opp.ngoId !== currentUser.id) {
          throw new Error('Unauthorized');
        }

        signup.status = status;
        saveMockData(data);
        return signup;
      } else {
        const { data: updated, error } = await supabase
          .from('signups')
          .update({ status })
          .eq('id', signupId)
          .select()
          .single();

        if (error) throw error;
        return updated;
      }
    },

    async delete(signupId) {
      const currentUser = db.auth.getCurrentUser();
      if (!currentUser || currentUser.role !== 'volunteer') {
        throw new Error('Unauthorized');
      }

      if (config.isMock) {
        const data = getMockData();
        const signup = data.signups.find(s => s.id === signupId);
        if (!signup) throw new Error('Registration not found');
        if (signup.volunteerId !== currentUser.id) throw new Error('Unauthorized');

        data.signups = data.signups.filter(s => s.id !== signupId);
        saveMockData(data);
        return true;
      } else {
        const { error } = await supabase
          .from('signups')
          .delete()
          .eq('id', signupId)
          .eq('volunteer_id', currentUser.id);

        if (error) throw error;
        return true;
      }
    }
  }
};

window.config = config;
window.db = db;

