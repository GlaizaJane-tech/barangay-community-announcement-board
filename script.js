(() => {
      'use strict';
      const STORAGE_KEY = 'barangayAnnouncementBoard.v1';
      const $ = (id) => document.getElementById(id);
      const dialog = $('announcementDialog');
      const form = $('announcementForm');
      let toastTimer;
      let announcements = loadAnnouncements();

      function loadAnnouncements() {
        try {
          const saved = localStorage.getItem(STORAGE_KEY);
          if (!saved) return [];
          const parsed = JSON.parse(saved);
          return Array.isArray(parsed) ? parsed.filter(isValidRecord) : [];
        } catch (error) {
          console.error('Could not read announcements from localStorage:', error);
          showToast('Saved data could not be read. Check browser storage settings.');
          return [];
        }
      }
      function isValidRecord(item) {
        return item && typeof item.id === 'string' && typeof item.title === 'string' && typeof item.description === 'string' && typeof item.category === 'string' && typeof item.date === 'string';
      }
      function persist() {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(announcements));
          return true;
        } catch (error) {
          console.error('Could not save announcements:', error);
          showToast('Could not save. Browser storage may be unavailable or full.');
          return false;
        }
      }
      function escapeCategory(value) { return value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''); }
      function formatDate(value) {
        const parts = value.split('-').map(Number);
        if (parts.length !== 3 || parts.some(Number.isNaN)) return value;
        return new Intl.DateTimeFormat(undefined, {year:'numeric', month:'short', day:'numeric'}).format(new Date(parts[0], parts[1]-1, parts[2]));
      }
      function showToast(message) {
        const toast = $('toast'); toast.textContent = message; toast.hidden = false;
        clearTimeout(toastTimer); toastTimer = setTimeout(() => { toast.hidden = true; }, 3000);
      }
      function render() {
        const query = $('searchInput').value.trim().toLowerCase();
        const category = $('categoryFilter').value;
        const sort = $('sortFilter').value;
        let visible = announcements.filter(item => {
          const matchesText = `${item.title} ${item.description} ${item.category}`.toLowerCase().includes(query);
          return matchesText && (category === 'all' || item.category === category);
        });
        visible.sort((a,b) => sort === 'oldest' ? a.date.localeCompare(b.date) : sort === 'title' ? a.title.localeCompare(b.title) : b.date.localeCompare(a.date));
        $('totalCount').textContent = announcements.length;
        $('communityCount').textContent = announcements.filter(a => ['Community','Events'].includes(a.category)).length;
        $('serviceCount').textContent = announcements.filter(a => ['Health','Public Services'].includes(a.category)).length;
        const list = $('announcementList'); list.replaceChildren();
        if (!visible.length) {
          const empty = document.createElement('div'); empty.className = 'empty';
          const icon = document.createElement('div'); icon.className = 'icon'; icon.textContent = announcements.length ? '⌕' : '▤';
          const heading = document.createElement('h3'); heading.textContent = announcements.length ? 'No matching announcements' : 'No announcements yet';
          const message = document.createElement('p'); message.textContent = announcements.length ? 'Try another search term or category.' : 'Create the first notice to get the community board started.';
          empty.append(icon, heading, message); list.append(empty); return;
        }
        visible.forEach(item => {
          const card = document.createElement('article'); card.className = 'card';
          const top = document.createElement('div'); top.className = 'card-top';
          const tag = document.createElement('span'); tag.className = `tag ${escapeCategory(item.category)}`; tag.textContent = item.category;
          const date = document.createElement('time'); date.className = 'date'; date.dateTime = item.date; date.textContent = formatDate(item.date);
          top.append(tag,date);
          const title = document.createElement('h3'); title.textContent = item.title;
          const description = document.createElement('p'); description.textContent = item.description;
          const foot = document.createElement('div'); foot.className = 'card-foot';
          const label = document.createElement('span'); label.className = 'date'; label.textContent = 'Community notice';
          const actions = document.createElement('div'); actions.className = 'card-actions';
          const edit = document.createElement('button'); edit.className = 'btn btn-light btn-small'; edit.type = 'button'; edit.textContent = 'Edit'; edit.setAttribute('aria-label', `Edit ${item.title}`); edit.addEventListener('click', () => openEdit(item.id));
          const remove = document.createElement('button'); remove.className = 'btn btn-danger btn-small'; remove.type = 'button'; remove.textContent = 'Delete'; remove.setAttribute('aria-label', `Delete ${item.title}`); remove.addEventListener('click', () => deleteAnnouncement(item.id));
          actions.append(edit,remove); foot.append(label,actions); card.append(top,title,description,foot); list.append(card);
        });
      }
      function localToday() { const now = new Date(); const offset = now.getTimezoneOffset(); return new Date(now.getTime() - offset * 60000).toISOString().slice(0,10); }
      function resetForm() { form.reset(); $('announcementId').value = ''; $('date').value = localToday(); $('dialogTitle').textContent = 'Create announcement'; $('saveButton').textContent = 'Publish announcement'; }
      function openCreate() { resetForm(); dialog.showModal(); $('title').focus(); }
      function openEdit(id) {
        const item = announcements.find(a => a.id === id); if (!item) return;
        $('announcementId').value = item.id; $('title').value = item.title; $('description').value = item.description; $('category').value = item.category; $('date').value = item.date;
        $('dialogTitle').textContent = 'Edit announcement'; $('saveButton').textContent = 'Save changes'; dialog.showModal(); $('title').focus();
      }
      function deleteAnnouncement(id) {
        const item = announcements.find(a => a.id === id); if (!item) return;
        if (!window.confirm(`Delete “${item.title}”? This cannot be undone.`)) return;
        const previous = announcements; announcements = announcements.filter(a => a.id !== id);
        if (!persist()) { announcements = previous; return; }
        render(); showToast('Announcement deleted.');
      }
      form.addEventListener('submit', event => {
        event.preventDefault();
        if (!form.reportValidity()) return;
        const id = $('announcementId').value;
        const record = {id: id || (window.crypto && crypto.randomUUID ? crypto.randomUUID() : `notice-${Date.now()}-${Math.random().toString(16).slice(2)}`), title:$('title').value.trim(), description:$('description').value.trim(), category:$('category').value, date:$('date').value};
        if (!record.title || !record.description || !record.category || !record.date) { showToast('Please complete all required fields.'); return; }
        if (record.title.length > 90 || record.description.length > 1200) { showToast('Please check the field length limits.'); return; }
        const previous = announcements;
        announcements = id ? announcements.map(item => item.id === id ? record : item) : [record, ...announcements];
        if (!persist()) { announcements = previous; return; }
        dialog.close(); resetForm(); render(); showToast(id ? 'Announcement updated.' : 'Announcement published.');
      });
      $('openCreate').addEventListener('click', openCreate);
      $('closeDialog').addEventListener('click', () => dialog.close());
      $('cancelDialog').addEventListener('click', () => dialog.close());
      dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
      $('searchInput').addEventListener('input', render);
      $('categoryFilter').addEventListener('change', render);
      $('sortFilter').addEventListener('change', render);
      $('barangayHeading').textContent = 'Barangay Announcement Board';
      render();
    })();