// =========================================================================
    // 1. Mobile Navigation Drawer Toggle
    // =========================================================================
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const menuIcon = document.getElementById('menu-icon');

    function toggleMobileMenu() {
      const isHidden = mobileMenu.classList.contains('hidden');
      if (isHidden) {
        mobileMenu.classList.remove('hidden');
        menuIcon.classList.remove('fa-bars');
        menuIcon.classList.add('fa-xmark');
      } else {
        mobileMenu.classList.add('hidden');
        menuIcon.classList.remove('fa-xmark');
        menuIcon.classList.add('fa-bars');
      }
    }

    mobileMenuBtn.addEventListener('click', toggleMobileMenu);

    // Close mobile menu when clicking any mobile nav link
    document.querySelectorAll('.mobile-link').forEach(link => {
      link.addEventListener('click', () => {
        if (!mobileMenu.classList.contains('hidden')) {
          toggleMobileMenu();
        }
      });
    });

    // =========================================================================
    // 2. One-Click Copy to Clipboard + Toast Notification
    // =========================================================================
    function showToast(message) {
      const container = document.getElementById('toast-container');
      const toast = document.createElement('div');
      toast.className = 'pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-2xl bg-navy-800/95 border border-purple-400/40 text-cream-50 text-sm font-medium shadow-2xl backdrop-blur-xl transform transition-all duration-300 translate-y-2 opacity-0';
      toast.innerHTML = `
        <span class="w-6 h-6 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-xs shrink-0">
          <i class="fa-solid fa-check"></i>
        </span>
        <span>${message}</span>
      `;
      container.appendChild(toast);

      // Animate in
      requestAnimationFrame(() => {
        toast.classList.remove('translate-y-2', 'opacity-0');
      });

      // Remove after 3 seconds
      setTimeout(() => {
        toast.classList.add('translate-y-2', 'opacity-0');
        setTimeout(() => toast.remove(), 300);
      }, 3000);
    }

    function copyToClipboard(text, label) {
      // Create temporary textarea for reliable iFrame-safe copy
      const tempInput = document.createElement('textarea');
      tempInput.value = text;
      tempInput.style.position = 'fixed';
      tempInput.style.opacity = '0';
      document.body.appendChild(tempInput);
      tempInput.select();
      try {
        document.execCommand('copy');
        showToast(`${label} copied to clipboard!`);
      } catch (err) {
        showToast(`Could not copy ${label}.`);
      }
      document.body.removeChild(tempInput);
    }

    // =========================================================================
    // 3. Project Case Study Data & Interactive Modal
    // =========================================================================
    const projectCaseStudies = {
      planix: {
        badge: 'UI/UX Case Study • App Concept',
        title: 'Planix – Student Assignment Reminder App',
        tags: ['UI/UX Design', 'Wireframing', 'App Concept', 'User Flows'],
        overview: 'Planned a student-focused assignment management application designed to eliminate missed deadlines and scattered academic notes by introducing structured subject-wise organization and timely due-date alerts.',
        highlights: [
          'Planned a student-focused assignment management application tailored for diploma and college schedules.',
          'Designed subject-wise assignment organization and automated due-date reminder features.',
          'Defined distinct student and teacher workflows for seamless task publishing and submission tracking.',
          'Focused on improving assignment tracking clarity and daily student productivity.'
        ],
        hasWorkflowInteractive: true
      },
      /* capital: {
        badge: 'Frontend & Responsive UI Case Study',
        title: 'Capital Management Website',
        tags: ['HTML', 'CSS', 'JavaScript', 'Responsive UI'],
        overview: 'Developed a responsive web platform focused on clean information hierarchy, structured layout grids, and clear visual presentation for financial and capital management concepts.',
        highlights: [
          'Developed a responsive website using semantic HTML, modern CSS, and interactive JavaScript.',
          'Worked extensively on website structure, visual layout hierarchy, and interface presentation.',
          'Ensured cross-device responsiveness across mobile, tablet, and desktop viewports.',
          'Applied high-contrast typography and intuitive navigation patterns for readability.'
        ],
        hasWorkflowInteractive: false,
        architectureNotes: [
          { title: 'Structure & Layout', desc: 'Modular sections with balanced whitespace and scannable cards.' },
          { title: 'Responsive Grid', desc: 'Fluid breakpoints ensuring zero horizontal overflow on mobile devices.' },
          { title: 'UI Presentation', desc: 'Clean visual hierarchy emphasizing key metrics and actions.' }
        ]
      }, */
      cyberqr: {
        badge: 'Cybersecurity & Web UI Case Study',
        title: 'CyberQR-Shield – QR Code Security Analysis Platform',
        tags: ['Cybersecurity', 'Web App', 'UI/UX', 'Threat Inspection'],
        overview: 'Worked on a cybersecurity project focused on QR code security analysis, empowering users to inspect embedded URLs and payloads before visiting potentially malicious destinations.',
        highlights: [
          'Worked on a cybersecurity project focused on QR code security analysis and safe URL inspection.',
          'Designed an intuitive interface allowing users to quickly scan/upload QR codes and interpret risk indicators.',
          'Structured security feedback clearly so non-technical users understand potential threats.'
        ],
        githubUrl: 'https://github.com/fanawala/CyberQR-Shield',
        hasWorkflowInteractive: false,
        architectureNotes: [
          { title: 'Payload Decoding', desc: 'Extracts underlying links and metadata from QR codes safely.' },
          { title: 'Security Analysis', desc: 'Evaluates URL structure and suspicious indicators.' },
          { title: 'Clear Risk UI', desc: 'Presents actionable safety status in an accessible interface.' }
        ]
      }
    };

    const projectModal = document.getElementById('project-modal');
    const projectModalBody = document.getElementById('project-modal-body');
    const modalCategoryBadge = document.getElementById('modal-category-badge');

    function openProjectModal(projectId) {
      const data = projectCaseStudies[projectId];
      if (!data) return;

      modalCategoryBadge.textContent = data.badge;

      const tagsHtml = data.tags.map(tag => 
        `<span class="text-xs font-medium px-3 py-1 rounded-lg bg-purple-500/15 text-purple-200 border border-purple-400/25">${tag}</span>`
      ).join('');

      const highlightsHtml = data.highlights.map(item => `
        <li class="flex items-start gap-3 text-sm text-cream-200/85">
          <span class="w-5 h-5 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center text-[10px] shrink-0 mt-0.5">
            <i class="fa-solid fa-check"></i>
          </span>
          <span>${item}</span>
        </li>
      `).join('');

      let extraSectionHtml = '';

      if (data.hasWorkflowInteractive) {
        // Interactive Student vs Teacher Flow Switcher for Planix
        extraSectionHtml = `
          <div class="p-5 rounded-2xl bg-navy-950/70 border border-white/10 space-y-4">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h4 class="font-display font-bold text-base text-cream-50">Interactive Workflow Breakdown</h4>
                <p class="text-xs text-cream-200/60">Switch roles to explore how Planix streamlines academic tasks</p>
              </div>
              <div class="inline-flex p-1 rounded-xl bg-white/5 border border-white/10">
                <button id="tab-student" onclick="switchPlanixRole('student')" class="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-gradient-to-r from-blue-500 to-purple-600 text-white transition">
                  <i class="fa-solid fa-user-graduate mr-1"></i> Student Flow
                </button>
                <button id="tab-teacher" onclick="switchPlanixRole('teacher')" class="px-3.5 py-1.5 rounded-lg text-xs font-semibold text-cream-200/70 hover:text-white transition">
                  <i class="fa-solid fa-chalkboard-user mr-1"></i> Teacher Flow
                </button>
              </div>
            </div>

            <!-- Role Steps Container -->
            <div id="planix-workflow-steps" class="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              <!-- Populated by switchPlanixRole('student') -->
            </div>
          </div>
        `;
      } else if (data.architectureNotes) {
        extraSectionHtml = `
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
            ${data.architectureNotes.map(note => `
              <div class="p-4 rounded-2xl bg-white/5 border border-white/10">
                <h4 class="font-display font-bold text-sm text-cream-50 mb-1">${note.title}</h4>
                <p class="text-xs text-cream-200/70 leading-relaxed">${note.desc}</p>
              </div>
            `).join('')}
          </div>
        `;
      }

      const githubButtonHtml = data.githubUrl ? `
        <div class="pt-2">
          <a href="${data.githubUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl font-semibold text-sm text-white btn-gradient shadow-lg">
            <i class="fa-brands fa-github text-base"></i>
            <span>Open GitHub Repository</span>
            <i class="fa-solid fa-arrow-up-right-from-square text-xs"></i>
          </a>
        </div>
      ` : '';

      projectModalBody.innerHTML = `
        <div class="space-y-3">
          <div class="flex flex-wrap gap-2">${tagsHtml}</div>
          <h3 class="font-display font-bold text-2xl sm:text-3xl text-cream-50">${data.title}</h3>
          <p class="text-sm sm:text-base text-cream-200/80 leading-relaxed">${data.overview}</p>
        </div>

        <div class="space-y-3">
          <h4 class="font-display font-bold text-sm uppercase tracking-wider text-blue-400">Key Responsibilities & Features</h4>
          <ul class="space-y-2.5">${highlightsHtml}</ul>
        </div>

        ${extraSectionHtml}
        ${githubButtonHtml}
      `;

      if (data.hasWorkflowInteractive) {
        switchPlanixRole('student');
      }

      projectModal.classList.remove('hidden');
      projectModal.classList.add('flex');
      document.body.style.overflow = 'hidden';
    }

    function switchPlanixRole(role) {
      const container = document.getElementById('planix-workflow-steps');
      const btnStudent = document.getElementById('tab-student');
      const btnTeacher = document.getElementById('tab-teacher');
      if (!container) return;

      const activeClasses = ['bg-gradient-to-r', 'from-blue-500', 'to-purple-600', 'text-white'];
      const inactiveClasses = ['text-cream-200/70', 'hover:text-white'];

      if (role === 'student') {
        btnStudent.classList.add(...activeClasses);
        btnStudent.classList.remove(...inactiveClasses);
        btnTeacher.classList.remove(...activeClasses);
        btnTeacher.classList.add(...inactiveClasses);

        container.innerHTML = `
          <div class="p-3.5 rounded-xl bg-white/5 border border-purple-400/25">
            <span class="text-[11px] font-bold text-purple-400">STEP 01</span>
            <h5 class="font-semibold text-sm text-cream-50 mt-0.5">Subject-Wise View</h5>
            <p class="text-xs text-cream-200/70 mt-1">Browse assignments categorized cleanly by subject and priority.</p>
          </div>
          <div class="p-3.5 rounded-xl bg-white/5 border border-blue-400/25">
            <span class="text-[11px] font-bold text-blue-400">STEP 02</span>
            <h5 class="font-semibold text-sm text-cream-50 mt-0.5">Due-Date Reminders</h5>
            <p class="text-xs text-cream-200/70 mt-1">Receive smart alerts ahead of upcoming submission deadlines.</p>
          </div>
          <div class="p-3.5 rounded-xl bg-white/5 border border-emerald-400/25">
            <span class="text-[11px] font-bold text-emerald-400">STEP 03</span>
            <h5 class="font-semibold text-sm text-cream-50 mt-0.5">Track Progress</h5>
            <p class="text-xs text-cream-200/70 mt-1">Mark tasks completed and monitor overall semester productivity.</p>
          </div>
        `;
      } else {
        btnTeacher.classList.add(...activeClasses);
        btnTeacher.classList.remove(...inactiveClasses);
        btnStudent.classList.remove(...activeClasses);
        btnStudent.classList.add(...inactiveClasses);

        container.innerHTML = `
          <div class="p-3.5 rounded-xl bg-white/5 border border-blue-400/25">
            <span class="text-[11px] font-bold text-blue-400">STEP 01</span>
            <h5 class="font-semibold text-sm text-cream-50 mt-0.5">Create Assignment</h5>
            <p class="text-xs text-cream-200/70 mt-1">Post subject-specific tasks with clear instructions and due dates.</p>
          </div>
          <div class="p-3.5 rounded-xl bg-white/5 border border-purple-400/25">
            <span class="text-[11px] font-bold text-purple-400">STEP 02</span>
            <h5 class="font-semibold text-sm text-cream-50 mt-0.5">Notify Batch</h5>
            <p class="text-xs text-cream-200/70 mt-1">Automatically sync deadlines to enrolled students' reminder feeds.</p>
          </div>
          <div class="p-3.5 rounded-xl bg-white/5 border border-emerald-400/25">
            <span class="text-[11px] font-bold text-emerald-400">STEP 03</span>
            <h5 class="font-semibold text-sm text-cream-50 mt-0.5">Monitor Submissions</h5>
            <p class="text-xs text-cream-200/70 mt-1">Review submission status across subjects in one structured dashboard.</p>
          </div>
        `;
      }
    }

    function closeProjectModal() {
      projectModal.classList.add('hidden');
      projectModal.classList.remove('flex');
      document.body.style.overflow = '';
    }

    // =========================================================================
    // 4. Resume Modal Controls
    // =========================================================================
    const resumeModal = document.getElementById('resume-modal');

    function openResumeModal() {
      resumeModal.classList.remove('hidden');
      resumeModal.classList.add('flex');
      document.body.style.overflow = 'hidden';
    }

    function closeResumeModal() {
      resumeModal.classList.add('hidden');
      resumeModal.classList.remove('flex');
      document.body.style.overflow = '';
    }

    function saveResume() {
      const resume = document.getElementById('resume-printable-area');

      if (typeof html2pdf === 'undefined') {
        const originalTitle = document.title;
        document.title = 'Alisha_Fanawala_Resume';
        window.print();
        document.title = originalTitle;
        return;
      }

      html2pdf()
        .set({
          margin: 8,
          filename: 'Alisha_Fanawala_Resume.pdf',
          image: { type: 'jpeg', quality: 0.98 },
          html2canvas: { scale: 2, useCORS: true },
          jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
        })
        .from(resume)
        .save();
    }

    // Close modals on backdrop click or Escape key
    projectModal.addEventListener('click', (e) => {
      if (e.target === projectModal) closeProjectModal();
    });
    resumeModal.addEventListener('click', (e) => {
      if (e.target === resumeModal) closeResumeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeProjectModal();
        closeResumeModal();
      }
    });

    // =========================================================================
    // 5. Contact Form Validation & Confirmation State
    // =========================================================================
  /*  const contactForm = document.getElementById('contact-form');
    const formSuccessState = document.getElementById('form-success-state');

    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();

      const nameInput = document.getElementById('sender-name');
      const emailInput = document.getElementById('sender-email');
      const subjectInput = document.getElementById('sender-subject');
      const messageInput = document.getElementById('sender-message');

      const errorName = document.getElementById('error-name');
      const errorEmail = document.getElementById('error-email');
      const errorMessage = document.getElementById('error-message');

      let isValid = true;

      // Validate Name
      if (nameInput.value.trim().length < 2) {
        errorName.classList.remove('hidden');
        isValid = false;
      } else {
        errorName.classList.add('hidden');
      }

      // Validate Email
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(emailInput.value.trim())) {
        errorEmail.classList.remove('hidden');
        isValid = false;
      } else {
        errorEmail.classList.add('hidden');
      }

      // Validate Message
      if (messageInput.value.trim().length < 10) {
        errorMessage.classList.remove('hidden');
        isValid = false;
      } else {
        errorMessage.classList.add('hidden');
      }

      if (!isValid) {
        showToast('Please fix the highlighted fields before sending.');
        return;
      }

      // Prepare pre-filled mailto link for convenience
      const mailSubject = encodeURIComponent(`${subjectInput.value} - from ${nameInput.value.trim()}`);
      const mailBody = encodeURIComponent(`Hi Alisha,\n\n${messageInput.value.trim()}\n\nBest regards,\n${nameInput.value.trim()}\n${emailInput.value.trim()}`);
      document.getElementById('direct-mailto-btn').href = `mailto:alishafanawala.gpgsit24@gmail.com?subject=${mailSubject}&body=${mailBody}`;

      document.getElementById('success-summary-text').textContent = 
        `Thank you, ${nameInput.value.trim()}! Your inquiry regarding "${subjectInput.value}" is ready.`;

      contactForm.classList.add('hidden');
      formSuccessState.classList.remove('hidden');
      showToast('Message validated! Ready to send.');
    });

    function resetContactForm() {
      contactForm.reset();
      formSuccessState.classList.add('hidden');
      contactForm.classList.remove('hidden');
    }*/
