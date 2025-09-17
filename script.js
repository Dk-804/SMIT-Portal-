// Basic SPA navigation & small interactive features

document.addEventListener('DOMContentLoaded', () => {
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('.section');
  const pageTitle = document.getElementById('pageTitle');
  const btnCollapse = document.getElementById('btnCollapse');
  const sidebar = document.getElementById('sidebar');
  const assignmentDetail = document.getElementById('assignmentDetail');
  const assignmentButtons = document.querySelectorAll('[data-action]');

  // show default section
  function showSection(id) {
    sections.forEach(s => s.classList.remove('visible'));
    const sec = document.getElementById(id);
    if (sec) sec.classList.add('visible');
  }

  // nav link clicks
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      navLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');

      const sectionId = link.getAttribute('data-section');
      showSection(sectionId);
      // update header title (trim icon emoji)
      pageTitle.textContent = link.textContent.trim();
      // hide any assignment detail panel
      if (assignmentDetail) assignmentDetail.classList.add('hidden');
    });
  });

  // collapse sidebar on small screens
  if (btnCollapse) {
    btnCollapse.addEventListener('click', () => {
      sidebar.classList.toggle('collapsed');
    });
  }

  // assignment view / upload buttons
  if (assignmentButtons) {
    assignmentButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const action = btn.getAttribute('data-action');
        const id = btn.getAttribute('data-id');
        if (action === 'view') {
          // show assignment detail panel with simple demo content
          if (assignmentDetail) {
            assignmentDetail.classList.remove('hidden');
            document.getElementById('assignmentTitle').textContent = btn.closest('tr').children[0].textContent;
            document.getElementById('assignmentDesc').textContent = 'This assignment asks you to build the project and upload files (HTML/CSS/JS). Make sure to follow instructions given by instructor.';
            window.scrollTo({ top: assignmentDetail.offsetTop - 80, behavior: 'smooth' });
          }
        } else if (action === 'upload') {
          alert('Upload dialog would open here (this is a demo).');
        }
      });
    });
  }

  // footer year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // initial show home
  showSection('home');
});
