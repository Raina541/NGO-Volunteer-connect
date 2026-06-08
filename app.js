// Global variables db, config, and storage are already declared globally in db.js

// ==========================================================================
// 1. Application State & DOM Cache
// ==========================================================================
const state = {
  currentUser: null,
  activeScreen: 'loading', // 'loading', 'auth', 'volunteer', 'ngo'
  activeTab: 'browse',     // volunteer: 'browse'/'my-signups', ngo: 'my-listings'/'applicants'
  opportunities: [],
  signups: []
};

// DOM Cache
let DOM = {};

function initDomCache() {
  DOM = {
    appContainer: document.getElementById('app-container'),
    
    // Screens
    screenLoading: document.getElementById('screen-loading'),
    screenAuth: document.getElementById('screen-auth'),
    screenVolunteer: document.getElementById('screen-volunteer'),
    screenNgo: document.getElementById('screen-ngo'),
    screenGuidelines: document.getElementById('screen-guidelines'),

    // Header & Profile
    dbConfigBadge: document.getElementById('db-config-badge'),
    navUserProfile: document.getElementById('nav-user-profile'),
    navUsername: document.getElementById('nav-username'),
    navUserRole: document.getElementById('nav-user-role'),
    userAvatarInitials: document.getElementById('user-avatar-initials'),
    signOutBtn: document.getElementById('sign-out-btn'),
    headerLogoBtn: document.getElementById('header-logo-btn'),
    guidelinesToggleBtn: document.getElementById('guidelines-toggle-btn'),

    // Auth Screen
    authForm: document.getElementById('auth-form'),
    authAlert: document.getElementById('auth-alert'),
    authSubmitBtn: document.getElementById('auth-submit-btn'),
    tabLogin: document.getElementById('tab-login'),
    tabRegister: document.getElementById('tab-register'),
    authSubtitle: document.getElementById('auth-subtitle'),
    regNameInput: document.getElementById('reg-name'),
    regSkillsInput: document.getElementById('reg-skills'),
    authEmailInput: document.getElementById('auth-email'),
    authPasswordInput: document.getElementById('auth-password'),
    roleCards: document.querySelectorAll('.role-card'),
    volunteerSkillsGroup: document.querySelector('.volunteer-skills-group'),
    registerOnlyElements: document.querySelectorAll('.register-only'),

    // Volunteer Dashboard
    volWelcomeTitle: document.getElementById('volunteer-welcome-title'),
    volTabBrowse: document.getElementById('vol-tab-browse'),
    volTabMySignups: document.getElementById('vol-tab-my-signups'),
    volViewBrowse: document.getElementById('vol-view-browse'),
    volViewMySignups: document.getElementById('vol-view-my-signups'),
    mySignupsCount: document.getElementById('my-signups-count'),
    searchOpps: document.getElementById('search-opps'),
    filterType: document.getElementById('filter-type'),
    opportunitiesGrid: document.getElementById('opportunities-grid'),
    opportunitiesEmptyState: document.getElementById('opportunities-empty-state'),
    mySignupsTableBody: document.getElementById('my-signups-table-body'),
    mySignupsEmptyState: document.getElementById('my-signups-empty-state'),
    volGoBrowseBtn: document.getElementById('vol-go-browse-btn'),

    // NGO Dashboard
    ngoWelcomeTitle: document.getElementById('ngo-welcome-title'),
    ngoTabMyListings: document.getElementById('ngo-tab-my-listings'),
    ngoTabApplicants: document.getElementById('ngo-tab-applicants'),
    ngoTabSettings: document.getElementById('ngo-tab-settings'),
    ngoViewListings: document.getElementById('ngo-view-listings'),
    ngoViewApplicants: document.getElementById('ngo-view-applicants'),
    ngoViewSettings: document.getElementById('ngo-view-settings'),
    applicantsCount: document.getElementById('applicants-count'),
    ngoListingsGrid: document.getElementById('ngo-listings-grid'),
    ngoListingsEmptyState: document.getElementById('ngo-listings-empty-state'),
    applicantsTableBody: document.getElementById('applicants-table-body'),
    ngoApplicantsEmptyState: document.getElementById('ngo-applicants-empty-state'),
    ngoPostNewBtn: document.getElementById('ngo-post-new-btn'),
    ngoPostFirstBtn: document.getElementById('ngo-post-first-btn'),
    settingsTheme: document.getElementById('settings-theme'),

    // Guidelines Screen
    guidelinesBackBtn: document.getElementById('guidelines-back-btn'),
    guidelinesSearch: document.getElementById('guidelines-search'),
    guidelinesSidebarLinks: document.getElementById('guidelines-sidebar-links'),
    guidelinesRenderedContent: document.getElementById('guidelines-rendered-content'),

    // Onboarding Modal
    ngoOnboardingModal: document.getElementById('ngo-onboarding-modal'),
    ngoOnboardingSubmit: document.getElementById('ngo-onboarding-submit'),
    onboardingThemeCards: document.querySelectorAll('.onboarding-theme-card'),

    // Modals
    dbConfigModal: document.getElementById('db-config-modal'),
    dbConfigForm: document.getElementById('db-config-form'),
    cfgUrl: document.getElementById('cfg-url'),
    cfgKey: document.getElementById('cfg-key'),
    btnResetSandbox: document.getElementById('btn-reset-sandbox'),
    
    postOppModal: document.getElementById('post-opp-modal'),
    postOppForm: document.getElementById('post-opp-form'),
    oppTitle: document.getElementById('opp-title'),
    oppType: document.getElementById('opp-type'),
    oppLocation: document.getElementById('opp-location'),
    oppDate: document.getElementById('opp-date'),
    oppDesc: document.getElementById('opp-desc'),
    
    modalCloseBtns: document.querySelectorAll('.modal-close-btn, .modal-close-btn-action, .modal-overlay')
  };
}

// Mode flags
let isRegisterMode = false;

// ==========================================================================
// 1.5. Icon Renderer Helper (Offline Safe)
// ==========================================================================
function createIconsSafe() {
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  } else {
    console.warn('Lucide icons library not loaded.');
  }
}

// ==========================================================================
// 2. Toast Notification Helper
// ==========================================================================
function showToast(message, type = 'success') {
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <i data-lucide="${type === 'success' ? 'check-circle' : 'alert-circle'}"></i>
    <span>${message}</span>
  `;
  document.body.appendChild(toast);
  createIconsSafe();
  
  // Trigger animation reflow
  setTimeout(() => toast.classList.add('show'), 10);
  
  // Remove after time
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// Add CSS variables for Toast into head dynamically
const toastStyle = document.createElement('style');
toastStyle.textContent = `
  .toast {
    position: fixed;
    bottom: 2rem;
    right: 2rem;
    display: flex;
    align-items: center;
    gap: 0.8rem;
    padding: 1rem 1.5rem;
    background: var(--bg-card);
    border: 1px solid var(--border-color);
    border-radius: var(--border-radius-sm);
    color: var(--text-main);
    box-shadow: 0 10px 30px rgba(0,0,0,0.5);
    z-index: 9999;
    transform: translateY(100px);
    opacity: 0;
    transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  }
  .toast.show {
    transform: translateY(0);
    opacity: 1;
  }
  .toast-success {
    border-left: 4px solid var(--secondary);
  }
  .toast-success i {
    color: var(--secondary);
  }
  .toast-error {
    border-left: 4px solid var(--danger);
  }
  .toast-error i {
    color: var(--danger);
  }
`;
document.head.appendChild(toastStyle);

// ==========================================================================
// 3. Screen Navigation Routing & UI Syncing
// ==========================================================================
function setScreen(screenName) {
  if (screenName === 'guidelines') {
    state.previousScreen = state.activeScreen !== 'guidelines' ? state.activeScreen : (state.previousScreen || 'auth');
  }
  state.activeScreen = screenName;
  
  // Hide all screens
  DOM.screenLoading.classList.add('hidden');
  DOM.screenAuth.classList.add('hidden');
  DOM.screenVolunteer.classList.add('hidden');
  DOM.screenNgo.classList.add('hidden');
  DOM.screenGuidelines.classList.add('hidden');

  // Show selected screen
  if (screenName === 'loading') DOM.screenLoading.classList.remove('hidden');
  else if (screenName === 'auth') DOM.screenAuth.classList.remove('hidden');
  else if (screenName === 'volunteer') DOM.screenVolunteer.classList.remove('hidden');
  else if (screenName === 'ngo') DOM.screenNgo.classList.remove('hidden');
  else if (screenName === 'guidelines') {
    DOM.screenGuidelines.classList.remove('hidden');
    initGuidelinesViewer();
  }

  // Sync Header profile details
  if (state.currentUser) {
    DOM.navUserProfile.classList.remove('hidden');
    DOM.navUsername.textContent = state.currentUser.fullName;
    DOM.navUserRole.textContent = state.currentUser.role === 'ngo' ? 'NGO Organization' : 'Volunteer';
    
    // Initials for avatar
    const words = state.currentUser.fullName.split(' ');
    const initials = words.map(w => w[0]).join('').substring(0, 2).toUpperCase();
    DOM.userAvatarInitials.textContent = initials;
  } else {
    DOM.navUserProfile.classList.add('hidden');
  }

  createIconsSafe();
}

function syncDbBadge() {
  if (config.isMock) {
    DOM.dbConfigBadge.className = 'db-badge mock-mode';
    DOM.dbConfigBadge.querySelector('.badge-label').textContent = 'Sandbox Mode';
  } else {
    DOM.dbConfigBadge.className = 'db-badge supabase-mode';
    DOM.dbConfigBadge.querySelector('.badge-label').textContent = 'Supabase Connected';
  }
}

// ==========================================================================
// 4. Data Fetching and Workspace Bootstrapping
// ==========================================================================
async function loadWorkspaceData() {
  if (!state.currentUser) return;

  try {
    if (state.currentUser.role === 'volunteer') {
      // Load volunteer side: listings and individual signups
      state.opportunities = await db.opportunities.list();
      state.signups = await db.signups.listForVolunteer(state.currentUser.id);
      
      DOM.volWelcomeTitle.textContent = `Welcome back, ${state.currentUser.fullName.split(' ')[0]}!`;
      DOM.mySignupsCount.textContent = state.signups.length;
      
      renderVolunteerOpportunities();
      renderVolunteerSignups();
    } else if (state.currentUser.role === 'ngo') {
      // Load NGO side: listings and applicant lists
      state.opportunities = await db.opportunities.list();
      state.signups = await db.signups.listForNgo(state.currentUser.id);

      DOM.ngoWelcomeTitle.textContent = state.currentUser.fullName;
      
      // Filter count of pending applicants
      const pendingCount = state.signups.filter(s => s.status === 'pending').length;
      DOM.applicantsCount.textContent = pendingCount;

      renderNgoListings();
      renderNgoApplicants();
    }
  } catch (error) {
    console.error('Error loading workspace data:', error);
    showToast('Failed to sync data: ' + error.message, 'error');
  }
}

// ==========================================================================
// 5. RENDERING: Volunteer Dashboard Functions
// ==========================================================================
function renderVolunteerOpportunities() {
  const searchQuery = DOM.searchOpps.value.toLowerCase();
  const locationFilter = DOM.filterType.value; // 'all', 'remote', 'in-person', 'hybrid'

  // Filter opportunities
  const filtered = state.opportunities.filter(opp => {
    const matchesSearch = 
      opp.title.toLowerCase().includes(searchQuery) ||
      opp.description.toLowerCase().includes(searchQuery) ||
      opp.ngoName.toLowerCase().includes(searchQuery) ||
      opp.location.toLowerCase().includes(searchQuery);

    const matchesType = locationFilter === 'all' || opp.type === locationFilter;

    return matchesSearch && matchesType;
  });

  DOM.opportunitiesGrid.innerHTML = '';

  if (filtered.length === 0) {
    DOM.opportunitiesEmptyState.classList.remove('hidden');
    return;
  }
  
  DOM.opportunitiesEmptyState.classList.add('hidden');

  filtered.forEach(opp => {
    // Cross-reference user signups to check application status
    const appliedRecord = state.signups.find(s => s.opportunityId === opp.id);
    
    let actionElement = '';
    if (appliedRecord) {
      const status = appliedRecord.status; // pending, approved, declined
      let statusClass = 'pending';
      if (status === 'approved') statusClass = 'approved';
      if (status === 'declined') statusClass = 'declined';
      
      actionElement = `
        <div class="status-pill ${statusClass}">
          <i data-lucide="${status === 'approved' ? 'check-circle-2' : status === 'declined' ? 'x-circle' : 'clock'}"></i>
          <span>${status}</span>
        </div>
      `;
    } else {
      actionElement = `
        <button class="btn btn-primary btn-block signup-action-btn" data-opp-id="${opp.id}">
          Apply / Sign Up
        </button>
      `;
    }

    const typeBadgeClass = 
      opp.type === 'remote' ? 'badge-remote' : 
      opp.type === 'hybrid' ? 'badge-hybrid' : 'badge-in-person';

    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <div class="card-header">
        <span class="ngo-badge">${opp.ngoName}</span>
        <span class="badge ${typeBadgeClass}">${opp.type}</span>
      </div>
      <h3 class="opp-title">${opp.title}</h3>
      <p class="opp-desc">${opp.description}</p>
      
      <div class="opp-meta-list">
        <div class="opp-meta-item">
          <i data-lucide="map-pin"></i>
          <span>${opp.location}</span>
        </div>
        <div class="opp-meta-item">
          <i data-lucide="calendar"></i>
          <span>Date: ${opp.date}</span>
        </div>
      </div>
      
      <div class="card-actions">
        ${actionElement}
      </div>
    `;

    DOM.opportunitiesGrid.appendChild(card);
  });

  // Attach signup event listeners
  document.querySelectorAll('.signup-action-btn').forEach(btn => {
    btn.addEventListener('click', async (e) => {
      const oppId = e.currentTarget.getAttribute('data-opp-id');
      e.currentTarget.disabled = true;
      e.currentTarget.textContent = 'Submitting...';

      try {
        await db.signups.create(oppId);
        showToast('Successfully registered for opportunity!');
        await loadWorkspaceData(); // refresh list
      } catch (err) {
        showToast(err.message, 'error');
        e.currentTarget.disabled = false;
        e.currentTarget.textContent = 'Apply / Sign Up';
      }
    });
  });

  createIconsSafe();
}

function renderVolunteerSignups() {
  DOM.mySignupsTableBody.innerHTML = '';
  
  if (state.signups.length === 0) {
    DOM.mySignupsTableBody.closest('.table-container').classList.add('hidden');
    DOM.mySignupsEmptyState.classList.remove('hidden');
    return;
  }

  DOM.mySignupsTableBody.closest('.table-container').classList.remove('hidden');
  DOM.mySignupsEmptyState.classList.add('hidden');

  state.signups.forEach(signup => {
    const tr = document.createElement('tr');
    
    const status = signup.status;
    let statusClass = 'pending';
    if (status === 'approved') statusClass = 'approved';
    if (status === 'declined') statusClass = 'declined';

    const typeBadgeClass = 
      signup.type === 'remote' ? 'badge-remote' : 
      signup.type === 'hybrid' ? 'badge-hybrid' : 'badge-in-person';

    // Cancel action only if status is pending
    const actionCell = signup.status === 'pending' 
      ? `<button class="btn btn-secondary btn-icon-only cancel-signup-btn" data-signup-id="${signup.id}" title="Withdraw Application">
           <i data-lucide="trash-2" style="color: var(--danger)"></i>
         </button>`
      : '<span style="color: var(--text-muted); font-size: 0.8rem">Finalized</span>';

    tr.innerHTML = `
      <td><strong>${signup.opportunityTitle}</strong></td>
      <td>${signup.ngoName}</td>
      <td>${signup.date}</td>
      <td>
        <span class="badge ${typeBadgeClass}" style="font-size: 0.65rem">${signup.type}</span>
        <div style="font-size: 0.75rem; color: var(--text-muted); margin-top: 2px">${signup.location}</div>
      </td>
      <td>
        <span class="status-pill ${statusClass}">
          <span class="badge-dot"></span>
          ${signup.status}
        </span>
      </td>
      <td>${actionCell}</td>
    `;

    DOM.mySignupsTableBody.appendChild(tr);
  });

  // Attach cancel listeners
  document.querySelectorAll('.cancel-signup-btn').forEach(btn => {
    btn.addEventListener('click', async (e) => {
      const signupId = e.currentTarget.getAttribute('data-signup-id');
      if (confirm('Are you sure you want to withdraw your application?')) {
        try {
          await db.signups.delete(signupId);
          showToast('Withdrew application successfully.');
          await loadWorkspaceData();
        } catch (err) {
          showToast('Failed to withdraw application: ' + err.message, 'error');
        }
      }
    });
  });

  createIconsSafe();
}

// ==========================================================================
// 6. RENDERING: NGO Dashboard Functions
// ==========================================================================
function renderNgoListings() {
  DOM.ngoListingsGrid.innerHTML = '';

  const myOpps = state.opportunities.filter(o => o.ngoId === state.currentUser.id);

  if (myOpps.length === 0) {
    DOM.ngoListingsGrid.classList.add('hidden');
    DOM.ngoListingsEmptyState.classList.remove('hidden');
    return;
  }

  DOM.ngoListingsGrid.classList.remove('hidden');
  DOM.ngoListingsEmptyState.classList.add('hidden');

  myOpps.forEach(opp => {
    // Count applicants for this opportunity
    const count = state.signups.filter(s => s.opportunityId === opp.id).length;
    const pendingCount = state.signups.filter(s => s.opportunityId === opp.id && s.status === 'pending').length;

    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <div class="card-header">
        <span class="ngo-badge">Our Listing</span>
        <span class="badge ${opp.type === 'remote' ? 'badge-remote' : opp.type === 'hybrid' ? 'badge-hybrid' : 'badge-in-person'}">${opp.type}</span>
      </div>
      <h3 class="opp-title">${opp.title}</h3>
      <p class="opp-desc">${opp.description}</p>
      
      <div class="opp-meta-list">
        <div class="opp-meta-item">
          <i data-lucide="map-pin"></i>
          <span>${opp.location}</span>
        </div>
        <div class="opp-meta-item">
          <i data-lucide="calendar"></i>
          <span>Scheduled: ${opp.date}</span>
        </div>
        <div class="opp-meta-item">
          <i data-lucide="users"></i>
          <span>${count} Applicants (${pendingCount} pending)</span>
        </div>
      </div>
      
      <div class="card-actions">
        <button class="btn btn-secondary btn-block delete-opp-btn" data-opp-id="${opp.id}">
          <i data-lucide="trash-2"></i> Delete Opportunity
        </button>
      </div>
    `;

    DOM.ngoListingsGrid.appendChild(card);
  });

  // Attach delete listeners
  document.querySelectorAll('.delete-opp-btn').forEach(btn => {
    btn.addEventListener('click', async (e) => {
      const oppId = e.currentTarget.getAttribute('data-opp-id');
      if (confirm('Are you sure you want to delete this listing? This will also remove any volunteer applications.')) {
        try {
          await db.opportunities.delete(oppId);
          showToast('Opportunity deleted successfully.');
          await loadWorkspaceData();
        } catch (err) {
          showToast(err.message, 'error');
        }
      }
    });
  });

  createIconsSafe();
}

function renderNgoApplicants() {
  DOM.applicantsTableBody.innerHTML = '';

  if (state.signups.length === 0) {
    DOM.applicantsTableBody.closest('.table-container').classList.add('hidden');
    DOM.ngoApplicantsEmptyState.classList.remove('hidden');
    return;
  }

  DOM.applicantsTableBody.closest('.table-container').classList.remove('hidden');
  DOM.ngoApplicantsEmptyState.classList.add('hidden');

  state.signups.forEach(signup => {
    const tr = document.createElement('tr');
    
    const status = signup.status;
    let statusClass = 'pending';
    if (status === 'approved') statusClass = 'approved';
    if (status === 'declined') statusClass = 'declined';

    let actionButtons = '';
    if (signup.status === 'pending') {
      actionButtons = `
        <div style="display: flex; gap: 0.5rem">
          <button class="btn btn-primary btn-icon-only approve-btn" data-signup-id="${signup.id}" title="Approve volunteer">
            <i data-lucide="check"></i>
          </button>
          <button class="btn btn-secondary btn-icon-only decline-btn" style="background: hsla(350, 80%, 55%, 0.15); border-color: hsla(350, 80%, 55%, 0.3); color: var(--danger)" data-signup-id="${signup.id}" title="Decline volunteer">
            <i data-lucide="x"></i>
          </button>
        </div>
      `;
    } else {
      actionButtons = `<span style="color: var(--text-muted); font-size: 0.8rem">Closed</span>`;
    }

    tr.innerHTML = `
      <td><strong>${signup.volunteerName}</strong></td>
      <td><a href="mailto:${signup.volunteerEmail}">${signup.volunteerEmail}</a></td>
      <td><div style="max-width: 250px; font-size: 0.85rem">${signup.skills || 'No skills listed'}</div></td>
      <td><span style="color: var(--primary); font-weight: 600">${signup.opportunityTitle}</span></td>
      <td>
        <span class="status-pill ${statusClass}">
          <span class="badge-dot"></span>
          ${signup.status}
        </span>
      </td>
      <td>${actionButtons}</td>
    `;

    DOM.applicantsTableBody.appendChild(tr);
  });

  // Attach approve/decline event listeners
  document.querySelectorAll('.approve-btn').forEach(btn => {
    btn.addEventListener('click', async (e) => {
      const id = e.currentTarget.getAttribute('data-signup-id');
      try {
        await db.signups.updateStatus(id, 'approved');
        showToast('Applicant approved!');
        await loadWorkspaceData();
      } catch (err) {
        showToast(err.message, 'error');
      }
    });
  });

  document.querySelectorAll('.decline-btn').forEach(btn => {
    btn.addEventListener('click', async (e) => {
      const id = e.currentTarget.getAttribute('data-signup-id');
      try {
        await db.signups.updateStatus(id, 'declined');
        showToast('Applicant declined.');
        await loadWorkspaceData();
      } catch (err) {
        showToast(err.message, 'error');
      }
    });
  });

  createIconsSafe();
}

// ==========================================================================
// 7. Event Handler Configurations & Initialization
// ==========================================================================
function initEventListeners() {
  
  // Auth Screen Switch Tabs
  DOM.tabLogin.addEventListener('click', () => {
    isRegisterMode = false;
    DOM.tabLogin.classList.add('active');
    DOM.tabRegister.classList.remove('active');
    DOM.authSubtitle.textContent = 'Sign in to search and apply for volunteer opportunities';
    DOM.authSubmitBtn.querySelector('span').textContent = 'Sign In';
    DOM.registerOnlyElements.forEach(el => el.classList.add('hidden'));
    DOM.volunteerSkillsGroup.classList.add('hidden');
    DOM.authAlert.classList.add('hidden');
  });

  DOM.tabRegister.addEventListener('click', () => {
    isRegisterMode = true;
    DOM.tabRegister.classList.add('active');
    DOM.tabLogin.classList.remove('active');
    DOM.authSubtitle.textContent = 'Create a free account to join VolunteerConnect';
    DOM.authSubmitBtn.querySelector('span').textContent = 'Create Account';
    DOM.registerOnlyElements.forEach(el => el.classList.remove('hidden'));
    
    // Check role to toggle skills
    const selectedRole = document.querySelector('input[name="reg-role"]:checked').value;
    if (selectedRole === 'volunteer') {
      DOM.volunteerSkillsGroup.classList.remove('hidden');
    } else {
      DOM.volunteerSkillsGroup.classList.add('hidden');
    }
    DOM.authAlert.classList.add('hidden');
  });

  // Handle Auth role selection grids
  DOM.roleCards.forEach(card => {
    card.addEventListener('click', (e) => {
      DOM.roleCards.forEach(c => c.classList.remove('active'));
      card.classList.add('active');
      const radio = card.querySelector('input[type="radio"]');
      radio.checked = true;
      
      // Toggle skills block
      if (radio.value === 'volunteer') {
        DOM.volunteerSkillsGroup.classList.remove('hidden');
      } else {
        DOM.volunteerSkillsGroup.classList.add('hidden');
      }
    });
  });

  // Authentication Submission
  DOM.authForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    DOM.authAlert.classList.add('hidden');
    
    const email = DOM.authEmailInput.value;
    const password = DOM.authPasswordInput.value;
    
    try {
      if (isRegisterMode) {
        const fullName = DOM.regNameInput.value;
        const role = document.querySelector('input[name="reg-role"]:checked').value;
        const skills = DOM.regSkillsInput.value;
        
        if (!fullName) throw new Error('Please enter your full name / organization name');

        if (role === 'ngo') {
          // Store details and show theme onboarding
          state.tempReg = { email, password, fullName, role, skills };
          DOM.ngoOnboardingModal.classList.remove('hidden');
          return;
        }

        DOM.authSubmitBtn.disabled = true;
        DOM.authSubmitBtn.querySelector('span').textContent = 'Creating account...';
        state.currentUser = await db.auth.signUp(email, password, fullName, role, skills);
        showToast('Account created successfully!');
        applyTheme('dark'); // volunteer defaults to dark
      } else {
        DOM.authSubmitBtn.disabled = true;
        DOM.authSubmitBtn.querySelector('span').textContent = 'Signing in...';
        state.currentUser = await db.auth.signIn(email, password);
        showToast('Logged in successfully.');
        
        if (state.currentUser.role === 'ngo') {
          const savedTheme = localStorage.getItem(`ngo_theme_${state.currentUser.id}`);
          if (savedTheme) {
            applyTheme(savedTheme);
          } else {
            DOM.ngoOnboardingModal.classList.remove('hidden');
            applyTheme('dark');
            return;
          }
        } else {
          applyTheme('dark');
        }
      }
      
      // Post-auth redirect
      await loadWorkspaceData();
      setScreen(state.currentUser.role);
    } catch (err) {
      console.error(err);
      DOM.authAlert.classList.remove('hidden');
      DOM.authAlert.querySelector('.alert-message').textContent = err.message || 'Authentication failed';
    } finally {
      DOM.authSubmitBtn.disabled = false;
      DOM.authSubmitBtn.querySelector('span').textContent = isRegisterMode ? 'Create Account' : 'Sign In';
    }
  });

  // Sign out Button
  DOM.signOutBtn.addEventListener('click', async () => {
    await db.auth.signOut();
    state.currentUser = null;
    state.opportunities = [];
    state.signups = [];
    
    // Clear forms
    DOM.authForm.reset();
    applyTheme('dark'); // default to dark
    
    setScreen('auth');
    showToast('Signed out successfully.');
  });

  // Volunteer tabs
  DOM.volTabBrowse.addEventListener('click', () => {
    DOM.volTabBrowse.classList.add('active');
    DOM.volTabMySignups.classList.remove('active');
    DOM.volViewBrowse.classList.remove('hidden');
    DOM.volViewMySignups.classList.add('hidden');
  });

  DOM.volTabMySignups.addEventListener('click', () => {
    DOM.volTabMySignups.classList.add('active');
    DOM.volTabBrowse.classList.remove('active');
    DOM.volViewMySignups.classList.remove('hidden');
    DOM.volViewBrowse.classList.add('hidden');
  });

  DOM.volGoBrowseBtn.addEventListener('click', () => {
    DOM.volTabBrowse.click();
  });

  // NGO tabs
  DOM.ngoTabMyListings.addEventListener('click', () => {
    DOM.ngoTabMyListings.classList.add('active');
    DOM.ngoTabApplicants.classList.remove('active');
    DOM.ngoTabSettings.classList.remove('active');
    DOM.ngoViewListings.classList.remove('hidden');
    DOM.ngoViewApplicants.classList.add('hidden');
    DOM.ngoViewSettings.classList.add('hidden');
  });

  DOM.ngoTabApplicants.addEventListener('click', () => {
    DOM.ngoTabApplicants.classList.add('active');
    DOM.ngoTabMyListings.classList.remove('active');
    DOM.ngoTabSettings.classList.remove('active');
    DOM.ngoViewApplicants.classList.remove('hidden');
    DOM.ngoViewListings.classList.add('hidden');
    DOM.ngoViewSettings.classList.add('hidden');
  });

  DOM.ngoTabSettings.addEventListener('click', () => {
    DOM.ngoTabSettings.classList.add('active');
    DOM.ngoTabMyListings.classList.remove('active');
    DOM.ngoTabApplicants.classList.remove('active');
    DOM.ngoViewSettings.classList.remove('hidden');
    DOM.ngoViewListings.classList.add('hidden');
    DOM.ngoViewApplicants.classList.add('hidden');
    
    // Load theme select state
    if (state.currentUser && state.currentUser.role === 'ngo') {
      const theme = localStorage.getItem(`ngo_theme_${state.currentUser.id}`) || 'light';
      DOM.settingsTheme.value = theme;
    }
  });

  // Header Logo click brings to dashboard if logged in
  DOM.headerLogoBtn.addEventListener('click', () => {
    if (state.currentUser) {
      setScreen(state.currentUser.role);
    }
  });

  // Search and Filters
  DOM.searchOpps.addEventListener('input', renderVolunteerOpportunities);
  DOM.filterType.addEventListener('change', renderVolunteerOpportunities);

  // --- MODAL TRIGGERS ---
  
  // Database Config Modal
  DOM.dbConfigBadge.addEventListener('click', () => {
    DOM.cfgUrl.value = storage.getItem('ngo_connect_supabase_url') || '';
    DOM.cfgKey.value = storage.getItem('ngo_connect_supabase_key') || '';
    DOM.dbConfigModal.classList.remove('hidden');
  });

  // Database Save Config Submit
  DOM.dbConfigForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const url = DOM.cfgUrl.value.trim();
    const key = DOM.cfgKey.value.trim();
    
    if (!url || !key) {
      showToast('Please enter both Supabase URL and Anon Key', 'error');
      return;
    }

    db.saveConfig(url, key);
  });

  // Database Reset to Sandbox Mode
  DOM.btnResetSandbox.addEventListener('click', () => {
    if (confirm('Are you sure you want to reset to Sandbox mode? This will clear Supabase configurations but keep local mock database.')) {
      db.saveConfig(null, null);
    }
  });

  // NGO post opportunity modals
  const openPostModal = () => {
    // Default date to tomorrow
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    DOM.oppDate.value = tomorrow.toISOString().split('T')[0];
    DOM.postOppModal.classList.remove('hidden');
  };
  DOM.ngoPostNewBtn.addEventListener('click', openPostModal);
  DOM.ngoPostFirstBtn.addEventListener('click', openPostModal);

  // NGO submit new opportunity
  DOM.postOppForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const title = DOM.oppTitle.value.trim();
    const type = DOM.oppType.value;
    const location = DOM.oppLocation.value.trim();
    const date = DOM.oppDate.value;
    const desc = DOM.oppDesc.value.trim();

    try {
      await db.opportunities.create(title, desc, location, type, date);
      showToast('New opportunity published!');
      DOM.postOppForm.reset();
      DOM.postOppModal.classList.add('hidden');
      await loadWorkspaceData();
    } catch (err) {
      showToast(err.message, 'error');
    }
  });

  // Modal Closures (close button, cancel action, overlay clicks)
  DOM.modalCloseBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      // Find parent modal
      const modal = e.currentTarget.closest('.modal');
      if (modal) modal.classList.add('hidden');
    });
  });

  // Close modals on Escape key
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      DOM.dbConfigModal.classList.add('hidden');
      DOM.postOppModal.classList.add('hidden');
    }
  });

  // Guidelines Search Input
  DOM.guidelinesSearch.addEventListener('input', () => {
    const query = DOM.guidelinesSearch.value.trim().toLowerCase();
    const mdContent = typeof BRAND_GUIDELINES_MD !== 'undefined' ? BRAND_GUIDELINES_MD : '';
    
    if (!query) {
      // Restore normal render
      initGuidelinesViewer();
      return;
    }
    
    // Perform search by finding matching lines in the markdown
    const lines = mdContent.split('\n');
    let resultsHtml = '';
    let currentHeader = '';
    let matchCount = 0;
    
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      if (line.startsWith('#')) {
        currentHeader = line;
      }
      
      if (line.toLowerCase().includes(query) && !line.startsWith('#')) {
        matchCount++;
        resultsHtml += `
          <div class="search-result-block" style="margin-bottom: 1.5rem; padding: 1rem; border-left: 3px solid var(--primary); background: var(--colorNeutralBackground2); border-radius: 0 4px 4px 0;">
            <div style="font-size: 0.8rem; color: var(--text-muted); margin-bottom: 0.4rem; font-weight: 600;">
              Section: ${currentHeader.replace(/#/g, '').trim()}
            </div>
            <div>${renderMarkdown(line)}</div>
          </div>
        `;
      }
    }
    
    if (matchCount === 0) {
      DOM.guidelinesRenderedContent.innerHTML = `
        <div class="empty-state">
          <i data-lucide="search-code" style="width: 36px; height: 36px; color: var(--text-muted); margin-bottom: 0.5rem;"></i>
          <h4>No matches found</h4>
          <p>We couldn't find any guidelines or components matching "${query}".</p>
        </div>
      `;
      createIconsSafe();
    } else {
      DOM.guidelinesRenderedContent.innerHTML = `
        <h3 style="margin-bottom: 1.5rem;">Found ${matchCount} matches for "${query}":</h3>
        ${resultsHtml}
      `;
      
      highlightSearchQuery(DOM.guidelinesRenderedContent, query);
    }
  });

  function highlightSearchQuery(element, query) {
    if (!element) return;
    const regex = new RegExp(`(${escapeRegExp(query)})`, 'gi');
    
    function recurse(node) {
      if (node.nodeType === 3) { // Text node
        const match = node.data.match(regex);
        if (match) {
          const span = document.createElement('span');
          span.innerHTML = node.data.replace(regex, '<mark style="background: rgba(245, 158, 11, 0.4); color: inherit; padding: 0 2px; border-radius: 2px;">$1</mark>');
          node.parentNode.replaceChild(span, node);
        }
      } else if (node.nodeType === 1 && node.childNodes && !/(style|script|iframe|pre|code)/i.test(node.tagName)) {
        for (let i = node.childNodes.length - 1; i >= 0; i--) {
          recurse(node.childNodes[i]);
        }
      }
    }
    recurse(element);
  }

  function escapeRegExp(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  // Guidelines Toggle and Back Button Events
  DOM.guidelinesToggleBtn.addEventListener('click', () => {
    setScreen('guidelines');
  });

  DOM.guidelinesBackBtn.addEventListener('click', () => {
    setScreen(state.previousScreen || 'auth');
  });

  // NGO Onboarding Theme Selector Card Click
  DOM.onboardingThemeCards.forEach(card => {
    card.addEventListener('click', () => {
      DOM.onboardingThemeCards.forEach(c => c.classList.remove('active'));
      card.classList.add('active');
    });
  });

  // NGO Onboarding Submit Click
  DOM.ngoOnboardingSubmit.addEventListener('click', async () => {
    const activeCard = document.querySelector('.onboarding-theme-card.active');
    const selectedTheme = activeCard ? activeCard.getAttribute('data-theme') : 'light';
    
    DOM.ngoOnboardingSubmit.disabled = true;
    DOM.ngoOnboardingSubmit.querySelector('span').textContent = 'Initializing...';
    
    try {
      if (state.tempReg) {
        // Registering a new NGO
        const { email, password, fullName, role, skills } = state.tempReg;
        state.currentUser = await db.auth.signUp(email, password, fullName, role, skills);
        state.tempReg = null;
        showToast('NGO account created successfully!');
      }
      
      if (state.currentUser) {
        // Save theme preference
        localStorage.setItem(`ngo_theme_${state.currentUser.id}`, selectedTheme);
        applyTheme(selectedTheme);
        DOM.settingsTheme.value = selectedTheme;
        
        // Load NGO dashboard
        await loadWorkspaceData();
        setScreen('ngo');
      }
      
      DOM.ngoOnboardingModal.classList.add('hidden');
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      DOM.ngoOnboardingSubmit.disabled = false;
      DOM.ngoOnboardingSubmit.querySelector('span').textContent = 'Enter Dashboard';
    }
  });

  // Settings Theme Change
  DOM.settingsTheme.addEventListener('change', () => {
    const selectedTheme = DOM.settingsTheme.value;
    if (state.currentUser) {
      localStorage.setItem(`ngo_theme_${state.currentUser.id}`, selectedTheme);
      applyTheme(selectedTheme);
      showToast(`Theme changed to ${selectedTheme} mode`);
    }
  });
}

// ==========================================================================
// 8. Application Bootstrap Initialize
// ==========================================================================
async function bootstrap() {
  initDomCache();
  syncDbBadge();
  initEventListeners();
  
  // Set current year in footer
  document.getElementById('footer-time').textContent = new Date().getFullYear();

  // Check if user has active session
  state.currentUser = db.auth.getCurrentUser();
  if (state.currentUser) {
    if (state.currentUser.role === 'ngo') {
      const savedTheme = localStorage.getItem(`ngo_theme_${state.currentUser.id}`);
      if (savedTheme) {
        applyTheme(savedTheme);
      } else {
        applyTheme('dark'); // default during onboarding
      }
    } else {
      applyTheme('dark'); // volunteer defaults to dark
    }
  } else {
    applyTheme('dark'); // guest defaults to dark
  }
  
  // Delay loading to show smooth connecting transition (simulating network)
  setTimeout(async () => {
    if (state.currentUser) {
      if (state.currentUser.role === 'ngo') {
        const savedTheme = localStorage.getItem(`ngo_theme_${state.currentUser.id}`);
        if (!savedTheme) {
          DOM.ngoOnboardingModal.classList.remove('hidden');
          setScreen('ngo');
          return;
        }
      }
      await loadWorkspaceData();
      setScreen(state.currentUser.role);
    } else {
      setScreen('auth');
    }
  }, 800);
}

// App initialized in global context on DOM ready (with immediate fallback if already loaded)
if (document.readyState === 'loading') {
  window.addEventListener('DOMContentLoaded', () => {
    bootstrap();
  });
} else {
  bootstrap();
}

function applyTheme(themeMode) {
  if (themeMode === 'dark') {
    document.body.classList.add('dark-theme');
  } else {
    document.body.classList.remove('dark-theme');
  }
}

function renderMarkdown(md) {
  let html = md;
  
  // Code blocks: ```js ... ```
  html = html.replace(/```(?:[a-zA-Z0-9]+)?\n([\s\S]*?)\n```/g, '<pre><code>$1</code></pre>');
  
  // Headers:
  html = html.replace(/^# (.*?)$/gm, '<h1>$1</h1>');
  html = html.replace(/^## (.*?)$/gm, '<h2>$1</h2>');
  html = html.replace(/^### (.*?)$/gm, '<h3>$1</h3>');
  html = html.replace(/^#### (.*?)$/gm, '<h4>$1</h4>');
  
  // Horizontal rule:
  html = html.replace(/^---$/gm, '<hr>');
  
  // Blockquotes:
  html = html.replace(/^> (.*?)$/gm, '<blockquote>$1</blockquote>');
  
  // Bold:
  html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
  // Italic:
  html = html.replace(/\*(.*?)\*/g, '<em>$1</em>');
  
  // Links:
  html = html.replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" target="_blank">$1</a>');
  
  // Inline code:
  html = html.replace(/`(.*?)`/g, '<code>$1</code>');
  
  // Tables:
  const lines = html.split('\n');
  let inTable = false;
  let tableRows = [];
  let renderedLines = [];
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (line.startsWith('|') && line.endsWith('|')) {
      if (!inTable) {
        inTable = true;
        tableRows = [];
      }
      tableRows.push(line);
    } else {
      if (inTable) {
        renderedLines.push(parseTable(tableRows));
        inTable = false;
      }
      renderedLines.push(lines[i]);
    }
  }
  if (inTable) {
    renderedLines.push(parseTable(tableRows));
  }
  
  html = renderedLines.join('\n');
  
  // List items:
  html = html.replace(/^\s*-\s+(.*?)$/gm, '<li>$1</li>');
  html = html.replace(/(<li>[\s\S]*?<\/li>)/g, '<ul>$1<\/ul>');
  html = html.replace(/<\/ul>\s*<ul>/g, ''); // merge consecutive <ul>s
  
  return html;
}

function parseTable(rows) {
  let html = '<div class="table-container" style="margin: 1.5rem 0;"><table class="data-table" style="width: 100%; border-collapse: collapse;">';
  const filteredRows = rows.filter(r => !r.match(/\|[\s\-:|]+\|/));
  
  filteredRows.forEach((row, idx) => {
    const cells = row.split('|').slice(1, -1).map(c => c.trim());
    html += '<tr>';
    cells.forEach(cell => {
      if (idx === 0) {
        html += `<th style="padding: 0.8rem 1rem; border-bottom: 2px solid var(--border-color); text-align: left; background: var(--colorNeutralBackground2); font-weight: 600;">${cell}</th>`;
      } else {
        html += `<td style="padding: 0.8rem 1rem; border-bottom: 1px solid var(--border-color);">${cell}</td>`;
      }
    });
    html += '</tr>';
  });
  
  html += '</table></div>';
  return html;
}

let guidelinesInitialized = false;
function initGuidelinesViewer() {
  if (guidelinesInitialized) return;
  guidelinesInitialized = true;
  
  const mdContent = typeof BRAND_GUIDELINES_MD !== 'undefined' ? BRAND_GUIDELINES_MD : '';
  const html = renderMarkdown(mdContent);
  DOM.guidelinesRenderedContent.innerHTML = html;
  
  // Parse headers for sidebar links
  const tempDiv = document.createElement('div');
  tempDiv.innerHTML = html;
  const headers = tempDiv.querySelectorAll('h1, h2, h3');
  DOM.guidelinesSidebarLinks.innerHTML = '';
  
  headers.forEach((header, idx) => {
    const text = header.textContent.trim();
    const level = header.tagName.toLowerCase();
    if (level === 'h1' || level === 'h2' || (level === 'h3' && text.includes('.'))) {
      const li = document.createElement('li');
      li.style.paddingLeft = level === 'h2' ? '10px' : level === 'h3' ? '20px' : '0px';
      
      const headerId = `guideline-section-${idx}`;
      const renderedHeader = DOM.guidelinesRenderedContent.querySelectorAll('h1, h2, h3')[idx];
      if (renderedHeader) renderedHeader.id = headerId;
      
      const a = document.createElement('a');
      a.href = `#${headerId}`;
      a.textContent = text;
      a.style.fontSize = level === 'h1' ? '0.9rem' : '0.8rem';
      a.style.fontWeight = level === 'h1' ? '600' : '400';
      a.style.color = level === 'h1' ? 'var(--text-main)' : 'var(--text-muted)';
      a.style.display = 'block';
      a.style.padding = '4px 0';
      a.style.transition = 'color var(--transition-fast)';
      
      a.addEventListener('click', (e) => {
        e.preventDefault();
        const element = document.getElementById(headerId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
      
      li.appendChild(a);
      DOM.guidelinesSidebarLinks.appendChild(li);
    }
  });
}
