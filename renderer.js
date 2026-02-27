document.addEventListener('DOMContentLoaded', () => {
  const startTimeInput = document.getElementById('start-time');
  const calculateBtn = document.getElementById('calculate-btn');
  const resultDiv = document.getElementById('result');
  const leaveTimeElement = document.getElementById('leave-time');
  const breakdownElement = document.getElementById('breakdown');

  // Set default time to 8:00 AM
  startTimeInput.value = '08:00';

  calculateBtn.addEventListener('click', calculateLeaveTime);
  startTimeInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      calculateLeaveTime();
    }
  });

  function calculateLeaveTime() {
    const startTime = startTimeInput.value;
    
    if (!startTime) {
      alert('Please enter a start time');
      return;
    }

    // Parse the start time
    const [hours, minutes] = startTime.split(':').map(Number);
    
    // Calculate leave time
    // 8.5 hours of work = 510 minutes
    const startMinutes = hours * 60 + minutes;
    const workMinutes = 8.5 * 60;
    const leaveMinutes = startMinutes + workMinutes;
    
    // Convert back to hours and minutes
    const leaveHours = Math.floor(leaveMinutes / 60);
    const leaveMins = leaveMinutes % 60;
    
    // Format the time (convert to 12-hour format)
    const formattedLeaveTime = formatTime(leaveHours, leaveMins);
    const formattedStartTime = formatTime(hours, minutes);
    
    // Display results
    leaveTimeElement.textContent = formattedLeaveTime;
    breakdownElement.innerHTML = `
      Started at ${formattedStartTime}<br>
      8 hours work + 30 min lunch break<br>
      Total: 8.5 hours
    `;
    
    resultDiv.classList.remove('hidden');
  }

  function formatTime(hours, minutes) {
    const period = hours >= 12 ? 'PM' : 'AM';
    const displayHours = hours > 12 ? hours - 12 : (hours === 0 ? 12 : hours);
    const displayMinutes = minutes.toString().padStart(2, '0');
    return `${displayHours}:${displayMinutes} ${period}`;
  }
});
