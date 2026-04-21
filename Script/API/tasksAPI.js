export async function getTasks(page = 0, size = 10){
  const response = await fetch(`http://localhost:8080/tasks?page=${page}&size=${size}`);
  const data = await response.json();
  return data;
}

export async function getSearch(searchValue) {
  const response = await fetch(`http://localhost:8080/tasks/search?value=${searchValue}`);
  const data = await response.json();
  return data;
}

export async function markDone(id, name) {
  const response = await fetch(`http://localhost:8080/tasks/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({completed: true, name: name})
  });

  const data = await response.json();
  return data;
}

export async function createTask(name, desc, tags) {
  const response = await fetch(`http://localhost:8080/tasks`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({name: name, description: desc, tags: tags, completed: false})
  });

  const data = await response.json();
  return data;
}

export async function deleteTask(id) {
  const response = await fetch(`http://localhost:8080/tasks/${id}`, {
    method: 'DELETE'
  });
}

export async function editTask(id, name, desc, tags) {
  const response = await fetch(`http://localhost:8080/tasks/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({name: name, description: desc, tags: tags})
  });

  const data = await response.json();
  return data;
}