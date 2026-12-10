/* Load after teacher-portal.js: assignments are view-only online. */
(function () {
  const e = v => escapeTeacherText(v), fr = () => window.tpLang && window.tpLang() === 'fr';
  window.assignmentManagementMarkup = () => `<section class="assignment-management">
    <h2>${fr() ? 'Affectations' : 'Assignments'}</h2>
    <p>${fr() ? "Consultation seulement. Modifiez-les dans le logiciel de l'école puis synchronisez." : 'View only. Edit them in the school app, then sync.'}</p>
    <input class="tp-input" id="assignmentSearch" type="search" placeholder="🔍" oninput="renderTeacherAssignments()">
    <p id="assignmentFeedback"></p>
    <div class="assignment-table-wrap"><table class="assignment-table"><tbody id="assignmentTableBody"></tbody></table></div></section>`;
  window.renderTeacherAssignments = () => {
    const q = (document.getElementById('assignmentSearch').value || '').toLowerCase();
    document.getElementById('assignmentTableBody').innerHTML = (teacherAssignmentData.assignments || [])
      .filter(a => a.status === 'ACTIVE' && [a.teacherName, a.className, a.subjectName].join(' ').toLowerCase().includes(q))
      .map(a => `<tr><td>${e(a.teacherName)}</td><td>${e(a.className)}</td><td>${e(a.subjectName)}</td></tr>`).join('');
  };
  window.loadTeacherAssignments = async () => {
    if (!document.getElementById('assignmentTableBody')) return;
    try { teacherAssignmentData = await portalControlRequest('getTeacherAssignmentData'); renderTeacherAssignments(); }
    catch (err) { document.getElementById('assignmentFeedback').textContent = err.message; }
  };
})();
