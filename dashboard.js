const user = localStorage.getItem('studyUser') || 'Scholar';

document.getElementById('welcomeText').innerText = `Welcome, ${user}`;

const tasks = JSON.parse(localStorage.getItem('tasks')) || [];

document.getElementById('count').innerText = tasks.filter(t => t.completed).length;