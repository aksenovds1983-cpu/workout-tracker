// js/ui.js

function formatDate(dateString) {
  const parts = dateString.split('-');
  return `${parts[2]}.${parts[1]}.${parts[0]}`;
}

function getTypeName(type) {
  const names = {
    'cardio': 'Кардио',
    'strength': 'Силовая',
    'yoga': 'Йога',
    'swimming': 'Плавание',
    'martial_arts': 'Единоборства',
    'crossfit': 'Кроссфит',
    'walking': 'Ходьба'
  };
  return names[type] || type;
}

export function calculateCalories(type, duration) {
  // Коэффициенты сжигания калорий в минуту
  const rates = {
    'cardio': 8,
    'strength': 5,
    'yoga': 3,
    'swimming': 10,
    'martial_arts': 12,
    'crossfit': 11,
    'walking': 4
  };
  
  const rate = rates[type] || 5; // по умолчанию 5 ккал/мин
  return Math.round(rate * duration);
}

export function updateStats(workouts) {
  const countEl = document.getElementById('total-count');
  const minutesEl = document.getElementById('total-minutes');
  const caloriesEl = document.getElementById('total-calories');

  let totalMinutes = 0;
  let totalCalories = 0;

  workouts.forEach(function(workout) {
    totalMinutes += workout.duration;
    totalCalories += workout.calories;
  });

  countEl.textContent = workouts.length;
  minutesEl.textContent = totalMinutes;
  caloriesEl.textContent = totalCalories;
}

export function renderWorkouts(workouts) {
  const list = document.getElementById('workout-list');
  const emptyHint = document.getElementById('empty-hint');

  list.innerHTML = '';

  if (workouts.length === 0) {
    emptyHint.style.display = 'block';
  } else {
    emptyHint.style.display = 'none';
  }

  workouts.forEach(function(workout) {
    const li = document.createElement('li');
    li.className = 'workout-item';
    li.dataset.id = workout.id;

    const infoDiv = document.createElement('div');
    infoDiv.className = 'workout-info';

    const title = document.createElement('strong');
    title.textContent = getTypeName(workout.type) + ' — ' + workout.duration + ' мин';
    
    const details = document.createElement('span');
    details.textContent = formatDate(workout.date) + ' · ' + workout.calories + ' ккал';

    infoDiv.append(title, document.createElement('br'), details);

    const btnDelete = document.createElement('button');
    btnDelete.className = 'btn-delete';
    btnDelete.textContent = 'Удалить';

    li.append(infoDiv, btnDelete);
    list.append(li);
  });
}