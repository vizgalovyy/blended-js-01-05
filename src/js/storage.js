const STORAGE_KEY = 'delivery-orders';

const initialOrders = [
  {
    id: 1,
    customer: 'Олена',
    product: 'Ноутбук',
    quantity: 1,
    isAvailable: true,
    status: 'new',
  },
  {
    id: 2,
    customer: 'Максим',
    product: 'Навушники',
    quantity: 2,
    isAvailable: false,
    status: 'new',
  },
  {
    id: 3,
    customer: 'Ірина',
    product: 'Клавіатура',
    quantity: 1,
    isAvailable: true,
    status: 'new',
  },
];

export function saveOrders(orders) {
  // Перетворіть orders на JSON-рядок і збережіть його за ключем STORAGE_KEY.
  localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
}

export function loadOrders() {
  // Отримайте дані зі сховища.
  // Якщо їх немає, поверніть [].
  // Виконайте JSON.parse() у try, а в catch поверніть [].
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) {
    return [];
  }
  try {
    return JSON.parse(data);
  } catch {
    console.log('не вдалося розпарсити дані');
    return [];
  }
}

let savedOrders = loadOrders();

// Запишіть у savedOrders результат loadOrders().
// Якщо масив порожній, створіть копію initialOrders і збережіть її.

if (savedOrders.length === 0) {
  savedOrders = [...initialOrders];
  saveOrders(savedOrders);
}
export let orders = savedOrders;
