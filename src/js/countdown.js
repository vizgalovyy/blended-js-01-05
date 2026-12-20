const countdown = document.querySelector('.js-countdown');

export function startDispatchCountdown(duration) {
  const endTime = Date.now() + duration;
  return new Promise(resolve => {
    countdown.textContent = `До завершення доставки: ${duration / 1000} с`;
    const intervalId = setInterval(() => {
      const timeLeft = endTime - Date.now();
      const seconds = Math.ceil(timeLeft / 1000);
      if (seconds <= 0) {
        clearInterval(intervalId);
        countdown.textContent = 'Доставку завершено';
        resolve();
        return;
      }
      countdown.textContent = `До завершення доставки: ${seconds} с`;
    }, 1000);
  });
}

// Для перевірки функції тимчасово приберіть коментар:
// startDispatchCountdown(10000);
