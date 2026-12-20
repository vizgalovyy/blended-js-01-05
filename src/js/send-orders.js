import { orders, saveOrders } from './storage.js';
import { renderOrders } from './render-orders.js';
import { startDispatchCountdown } from './countdown.js';

const sendOrdersButton = document.querySelector('.js-send-orders');
const deliveryMessage = document.querySelector('.js-check-summary');

export function setupOrderDelivery(orders) {
  sendOrdersButton.addEventListener('click', () => {
    const readyOrders = orders.filter(order => order.status === 'ready');
    const unavailableOrders = orders.filter(
      order => order.status === 'unavailable'
    );
    if (readyOrders.length === 0) {
      deliveryMessage.textContent = `Немає перевірених замовлень, готових до відправки. Не в наявності: ${unavailableOrders.length}`;
      return;
    }

    sendOrdersButton.disabled = true;
    readyOrders.forEach(order => (order.status = 'delivering'));
    saveOrders(orders);
    renderOrders(orders);
    deliveryMessage.textContent = 'Замовлення доставляються';

    startDispatchCountdown(5000)
      .then(() => {
        readyOrders.forEach(order => (order.status = 'delivered'));
        saveOrders(orders);
        renderOrders(orders);
        deliveryMessage.textContent = `Доставлено: ${readyOrders.length}. Не в наявності: ${unavailableOrders.length}`;
      })
      .finally(() => {
        sendOrdersButton.disabled = false;
      });
  });
}

setupOrderDelivery(orders);
