// Utility
function $(id){return document.getElementById(id);}

let tasks=[];
let filter='all';
let searchTerm='';

// Load from localStorage
function load(){
  const data=localStorage.getItem('dailyJournal');
  if(data) tasks=JSON.parse(data);
}

// Save to localStorage
function save(){
  localStorage.setItem('dailyJournal',JSON.stringify(tasks));
}

// Render tasks
function render(){
  const list=$("task-list");
  list.innerHTML='';
  const filtered=tasks.filter(t=>{
    if(filter==='today') return t.due===todayStr();
    if(filter==='upcoming') return t.due && t.due>todayStr();
    if(filter==='completed') return t.completed;
    return true;
  }).filter(t=>t.title.toLowerCase().includes(searchTerm));

  filtered.forEach(t=>{
    const li=document.createElement('li');li.className='task-item';
    if(t.completed) li.classList.add('completed');
    li.innerHTML=`<input type='checkbox' class='checkbox' data-id='${t.id}' ${t.completed?'checked':''}>
      <span class='title'>${t.title}</span>
      <span class='priority ${t.priority}' data-id='${t.id}' title='${t.priority}'></span>
      ${t.due?`<span class='due' data-id='${t.id}'>${t.due}</span>`:''}
      <div class='actions'>
        <button class='edit' data-id='${t.id}'>✏️</button>
        <button class='delete' data-id='${t.id}'>🗑️</button>
      </div>`;
    list.appendChild(li);
  });

  // Update counts
  $("count-all").textContent=tasks.length;
  $("count-today").textContent=tasks.filter(t=>t.due===todayStr()).length;
  $("count-upcoming").textContent=tasks.filter(t=>t.due && t.due>todayStr()).length;
  $("count-completed").textContent=tasks.filter(t=>t.completed).length;

  $("completed-today").textContent=tasks.filter(t=>t.due===todayStr() && t.completed).length;
  $("pending-count").textContent=tasks.filter(t=>!t.completed).length;
  const percent=tasks.length?Math.round(tasks.filter(t=>t.completed).length/tasks.length*100):0;
  $("progress-percent").textContent=percent+'%';
  $("progress-fill").style.width=percent+'%';
}

function todayStr(){return new Date().toISOString().split('T')[0];}

function addTask(){
  const title=$("new-title").value.trim();
  if(!title) return;
  const desc=$("new-desc").value.trim();
  const priority=$("new-priority").value;
  const due=$("new-due").value;
  const id=Date.now();
  tasks.push({id,title,desc,priority,due,completed:false});
  save();
  render();
  $("new-title").value='';$("new-desc").value='';$("new-due").value='';
}

function toggleComplete(id){
  const t=tasks.find(t=>t.id===id);
  if(t){t.completed=!t.completed;save();render();}
}

function deleteTask(id){
  tasks=tasks.filter(t=>t.id!==id);save();render();
}

function editTask(id){
  const t=tasks.find(t=>t.id===id);
  if(!t) return;
  const newTitle=prompt('Edit title',t.title);
  if(newTitle!==null) t.title=newTitle;
  const newDesc=prompt('Edit description',t.desc);
  if(newDesc!==null) t.desc=newDesc;
  const newPriority=prompt('Priority (Low,Medium,High)',t.priority);
  if(newPriority) t.priority=newPriority;
  const newDue=prompt('Due date (YYYY-MM-DD)',t.due);
  if(newDue!==null) t.due=newDue;
  save();render();
}

// Event listeners
$("add-btn").addEventListener('click',addTask);
$("task-list").addEventListener('click',e=>{
  const id=parseInt(e.target.dataset.id);
  if(e.target.classList.contains('checkbox')) toggleComplete(id);
  else if(e.target.classList.contains('delete')) deleteTask(id);
  else if(e.target.classList.contains('edit')) editTask(id);
});

$("nav ul").addEventListener('click',e=>{
  const li=e.target.closest('li');
  if(li){filter=li.dataset.filter;render();}
});

$("search").addEventListener('input',e=>{searchTerm=e.target.value.toLowerCase();render();});

// Initialize
function init(){
  $("today-date").textContent=todayStr();
  load();render();
}
init();
