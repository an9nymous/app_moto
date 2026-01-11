let speedData = [];
let timeLabels = [];

const ctx = document.getElementById('speedChart').getContext('2d');

const speedChart = new Chart(ctx, {
  type: 'line',
  data: {
    labels: timeLabels,
    datasets: [{
      label: 'Velocità (km/h)',
      data: speedData,
      borderColor: 'lime',
      tension: 0.3
    }]
  },
  options: {
    responsive: true,
    scales: {
      y: {
        beginAtZero: true
      }
    }
  }
});

function updateGraph(speed) {
  const now = new Date().toLocaleTimeString();

  timeLabels.push(now);
  speedData.push(speed);

  if (speedData.length > 50) {
    speedData.shift();
    timeLabels.shift();
  }

  speedChart.update();
}
