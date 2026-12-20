import { orders, saveOrders } from './storage.js';
import { renderOrders } from './render-orders.js';

const ordersList = document.querySelector('.js-orders');

export function checkOrder(order) {
  // Поверніть проміс із затримкою 1000 мс.
  // Для доступного товару викличте resolve() зі статусом ready.
  // Для недоступного — reject() зі статусом unavailable.

  return new Promise((resolve, reject) => {
    // Виконайте перевірку після затримки.
    setTimeout(() => {
      if (order.isAvailable) {
        resolve({ id: order.id, status: 'ready' });
      } else {
        reject({ id: order.id, status: 'unavailable' });
      }
    }, 1000);
  });
}

export function setupOrderCheck(orders) {
  // Додайте делегований слухач click на ordersList.
  // Знайдіть кнопку й замовлення за data-id.
  // Вимкніть кнопку та викличте checkOrder(order).
  // Обробіть результат через then(), catch() і finally().
  // У finally() збережіть і повторно відобразіть orders.
  ordersList.addEventListener('click', event => {
    const btn = event.target.closest('.js-check-order');

    if (!btn) {
      return;
    }

    const id = Number(btn.dataset.id);
    const order = orders.find(order => order.id === id);

    if (!order) return;

    btn.disabled = true;

    checkOrder(order)
      .then(({ status }) => {
        order.status = status;
      })
      .catch(({ status }) => {
        order.status = status;
      })
      .finally(() => {
        saveOrders(orders);
        renderOrders(orders);
      });
  });
}

// Викличте setupOrderCheck() для масиву orders.
setupOrderCheck(orders);
