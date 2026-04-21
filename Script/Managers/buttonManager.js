import {getTasks, markDone, createTask, deleteTask, editTask, getSearch} from '../API/tasksAPI.js';
import {renderTasks} from '../Managers/taskManager.js';

export function initListeners(){

  let pageNum = 0;
  const prevPage = document.querySelector('.prev-page-btn'); 
  const nextPage = document.querySelector('.next-page-btn');

  const searchInput = document.querySelector('.search');
  const createBtn = document.querySelector('.create-task-btn');
  const modalBg = document.querySelector('.create-modal-bg');
  const submitBtn = document.querySelector('.create-submit-btn');

  const markDoneBtn = document.querySelector('.mark-done');
  const removeBtn = document.querySelector('.remove-btn');
  const editBtn = document.querySelector('.edit-btn');

  //null = create mode
  //int = edit mode
  let editingTaskId = null;

  createBtn.addEventListener('click', () => {
    editingTaskId = null;
    clearInput();

    modalBg.classList.toggle('active');
  });

  nextPage.addEventListener('click', async () => {
    pageNum++;
    const data = await getTasks(pageNum);
    renderTasks(data);
  });

  prevPage.addEventListener('click', async () => {
    if(pageNum <= 0) return;
    pageNum--;
    const data = await getTasks(pageNum);
    renderTasks(data);
  });

  modalBg.addEventListener('click', (e) => {
    if(e.target === modalBg) modalBg.classList.toggle('active');
  });

  submitBtn.addEventListener('click', async () => {
    const name = document.querySelector('.task-name-input').value;
    const desc = document.querySelector('.task-desc-input').value;
    const tags = document.querySelector('.task-tags-input').value.split(' ').filter(t => t !== '');

    if(name == null || name == '') return;


    if(editingTaskId !== null) {
      await editTask(editingTaskId, name, desc, tags);
    } else {
      await createTask(name, desc, tags);
    }

    await renderTasks(null);
    modalBg.classList.toggle('active');

    clearInput();
  });

  searchInput.addEventListener('input', async () => {
    const data = await getSearch(searchInput.value);
    renderTasks(data);
  });

  document.querySelector('.task-list').addEventListener('click', async (e) => {
  const markBtn = e.target.closest('.mark-done');
  const removeBtn = e.target.closest('.remove-btn');
  const editBtn = e.target.closest('.edit-btn');

  if (markBtn) {
    const container = markBtn.closest('.task');

    const id = container.dataset.taskid;
    const name = container.querySelector('.task-name').textContent;

    await markDone(id, name);
    await renderTasks(null);
  }

  if (removeBtn) {
    const id = removeBtn.closest('.task').dataset.taskid;
    await deleteTask(id);
    await renderTasks(null);
  }

  if (editBtn) {
    const container = editBtn.closest('.task');
    const id = container.dataset.taskid;
    
    editingTaskId = id;

    document.querySelector('.task-name-input').value = 
      container.querySelector('.task-name').textContent;
    document.querySelector('.task-desc-input').value = 
      container.querySelector('.task-desc').textContent;

    const tags = [...container.querySelectorAll('.tag')]
        .map(tag => tag.textContent.trim().replace('#', ''))
        .join(' ');

    document.querySelector('.task-tags-input').value = tags;
      

    modalBg.classList.add('active');
  }
});
}

function clearInput(){
  document.querySelector('.task-name-input').value = '';
  document.querySelector('.task-desc-input').value = '';
  document.querySelector('.task-tags-input').value = '';
}