// js/main.js
import { loadWorkouts, saveWorkouts } from './storage.js';
import { renderWorkouts, updateStats, calculateCalories } from './ui.js';
import { initTheme } from './theme.js';

const form = document.getElementById('workout-form');
const typeInput = document.getElementById('workout-type');
const durationInput = document.getElementById('workout-duration');
const dateInput = document.getElementById('workout-date');
const list = document.getElementById('workout-list');

let workouts = loadWorkouts();

function init() {
  if (!form) return; 

  const today = new Date().toISOString().split('T')[0];
  dateInput.value = today;

  renderWorkouts(workouts);
  updateStats(workouts);
}

if (form) {
  form.addEventListener('submit', function(event) {
    event.preventDefault();

    const type = typeInput.value;
    const duration = Number(durationInput.value);
    const date = dateInput.value;

    if (!type || !duration || !date) return;

    const newWorkout = {
      id: Date.now(),
      type: type,
      duration: duration,
      date: date,
      calories: calculateCalories(type, duration)
    };

    workouts.push(newWorkout);
    saveWorkouts(workouts);

    renderWorkouts(workouts);
    updateStats(workouts);

    form.reset();
    const today = new Date().toISOString().split('T')[0];
    dateInput.value = today;
  });
}

if (list) {
  list.addEventListener('click', function(event) {
    const btn = event.target.closest('.btn-delete');
    if (!btn) return;

    const li = btn.closest('.workout-item');
    const id = Number(li.dataset.id);

    workouts = workouts.filter(function(workout) {
      return workout.id !== id;
    });

    saveWorkouts(workouts);
    renderWorkouts(workouts);
    updateStats(workouts);
  });
}

// Запуск
init();
initTheme();