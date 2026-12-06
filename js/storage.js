// js/storage.js
const STORAGE_KEY = 'workouts';

export function loadWorkouts() {
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) {
    return []; 
  }
  return JSON.parse(data);
}

export function saveWorkouts(workouts) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(workouts));
}