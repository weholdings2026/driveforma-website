(() => {
 'use strict';
 const demo = document.querySelector('[data-lead-demo]');
 if (!demo) return;
 const members = {
  alex: {name:'Daniel Rivera',duty:'General',actions:18,done:5,messages:4,latest:'Completed a customer follow-up',context:'Followed up after a showroom visit.',work:'Check in after the test drive',detail:'Today · Follow-up · Open'},
  morgan: {name:'Morgan Lee',duty:'Reviews',actions:12,done:3,messages:2,latest:'Updated a customer record',context:'Updated the record with details for the next conversation.',work:'Pick up a post-delivery review request',detail:'Today · Review request · Open'},
  sam: {name:'Sam Patel',duty:'Marketing',actions:9,done:2,messages:3,latest:'Prepared a vehicle listing',context:'Collected photos and wording for the listing draft.',work:'Prepare the next vehicle listing',detail:'Today · Marketing · Open'}
 };
 const tabs = [...demo.querySelectorAll('[data-lead-tab]')];
 const personButtons = [...demo.querySelectorAll('[data-lead-member]')];
 const form = demo.querySelector('[data-lead-assignment]');
 const setDefaultDueDate = () => {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const month = String(tomorrow.getMonth() + 1).padStart(2, '0');
  const day = String(tomorrow.getDate()).padStart(2, '0');
  form.elements.date.defaultValue = `${tomorrow.getFullYear()}-${month}-${day}`;
 };
 setDefaultDueDate();
 const assigned = new Map();
 let selected = 'alex';
 let active = 'overview';
 const field = key => demo.querySelector('[data-lead-' + key + ']');
 const write = (key, value) => { field(key).textContent = value; };
 const tabList = demo.querySelector('.td-lead-tabs');
 const panelFor = tab => document.getElementById(tab.getAttribute('aria-controls'));
 const showTab = (name, moveFocus = false, source = 'manual') => {
  if (!tabs.some(tab => tab.dataset.leadTab === name)) return;
  active = name;
  demo.dataset.leadActive = name;
  const flow = demo.dataset.leadLayout === 'flow';
  tabList.setAttribute('role', flow ? 'navigation' : 'tablist');
  tabs.forEach(tab => {
   const on = tab.dataset.leadTab === name;
   const panel = panelFor(tab);
   if (flow) {
    tab.removeAttribute('role');
    tab.removeAttribute('aria-selected');
    if (on) tab.setAttribute('aria-current','step'); else tab.removeAttribute('aria-current');
    tab.tabIndex = 0;
    panel.removeAttribute('role');
    panel.hidden = false;
   } else {
    tab.setAttribute('role','tab');
    tab.setAttribute('aria-selected', String(on));
    tab.removeAttribute('aria-current');
    tab.tabIndex = on ? 0 : -1;
    panel.setAttribute('role','tabpanel');
    panel.hidden = !on;
   }
   if (on && moveFocus) tab.focus({preventScroll:true});
  });
  demo.dispatchEvent(new CustomEvent('td:stagechange',{detail:{name,source}}));
 };
 demo.addEventListener('td:request-stage',event => showTab(event.detail.name,false,'scroll'));
 demo.addEventListener('td:layout',event => {
  demo.dataset.leadLayout = event.detail.mode;
  showTab(active,false,'layout');
 });
 const dateLabel = value => new Intl.DateTimeFormat('en', {month:'short',day:'numeric',year:'numeric'}).format(new Date(value + 'T12:00:00'));
 const renderPerson = () => {
  const person = members[selected];
  ['name','duty','actions','done','messages','latest','context'].forEach(key => write(key,person[key]));
  const task = assigned.get(selected);
  write('work', task ? task.note : person.work);
  write('work-detail', task ? dateLabel(task.date) + ' · Follow-up · Open' : person.detail);
  personButtons.forEach(button => {
   if (button.closest('#lead103-person')) button.setAttribute('aria-pressed',String(button.dataset.leadMember === selected));
  });
  form.elements.assignee.value = selected;
 };
 tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => showTab(tab.dataset.leadTab));
  tab.addEventListener('keydown', event => {
   let target = index;
   if (event.key === 'ArrowRight') target = (index + 1) % tabs.length;
   else if (event.key === 'ArrowLeft') target = (index + tabs.length - 1) % tabs.length;
   else if (event.key === 'Home') target = 0;
   else if (event.key === 'End') target = tabs.length - 1;
   else return;
   event.preventDefault();
   showTab(tabs[target].dataset.leadTab,true);
  });
 });
 personButtons.forEach(button => button.addEventListener('click', () => {
  const fromOverview = active === 'overview';
  selected = button.dataset.leadMember;
  renderPerson();
  showTab('person');
  if (fromOverview) demo.querySelector('#lead103-person [data-lead-member="' + selected + '"]').focus({preventScroll:true});
 }));
 demo.querySelector('[data-lead-open-assign]').addEventListener('click', () => {
  showTab('assign');
  form.elements.assignee.focus({preventScroll:true});
 });
 form.elements.note.addEventListener('input', () => form.elements.note.setCustomValidity(''));
 form.addEventListener('submit', event => {
  event.preventDefault();
  const note = form.elements.note.value.trim();
  if (!note) {form.elements.note.setCustomValidity('Add a note about the follow-up.');form.elements.note.reportValidity();return;}
  const id = form.elements.assignee.value;
  const date = form.elements.date.value;
  assigned.clear();
  assigned.set(id,{note,date});
  selected = id;
  renderPerson();
  write('queue-label',members[id].name + ' · Assigned work');
  write('queue-title','Follow up with Alex Lee');
  write('queue-note',note);
  write('queue-person',members[id].name);
  write('queue-date',dateLabel(date));
  write('queue-state','Open');
  const notification = field('notification');
  notification.hidden = false;
  notification.textContent = 'Sample in-app notification for the assignee.';
  write('status','Follow-up assigned to ' + members[id].name + '. Open Member details to see it in their work queue.');
 });
 demo.querySelector('[data-lead-reset]').addEventListener('click', () => {
  assigned.clear();
  selected = 'alex';
  setDefaultDueDate();
  form.reset();
  form.elements.note.setCustomValidity('');
  renderPerson();
  write('queue-label','Assigned work');
  write('queue-title','Follow-up');
  write('queue-note','The assigned follow-up will appear here with its due date and note.');
  write('queue-person','Not assigned yet');write('queue-date','Choose a date');write('queue-state','Ready to assign');
  field('notification').hidden=true;
  write('status','Choose a team member and a due date.');
  showTab('overview',true);
 });
 renderPerson();
 showTab('overview',false,'init');
})();
