function calculateSubtotal(price, quantity) {
  if (price <= 0 || quantity <= 0) {
    return 0;
  }
  return price * quantity;
}

// function calculateSubtotal(price, quantity) {
//     return price <= 0 || quantity <= 0 ? 0 : price * quantity;
// }

// Створіть функцію calculateSubtotal(price, quantity), яка отримує ціну одного товару та його кількість.

// Функція повинна:

// повернути добуток price і quantity;
// повернути 0, якщо ціна або кількість менші чи дорівнюють нулю.

// Перевірте функцію:

console.log(calculateSubtotal(250, 3)); // 750
console.log(calculateSubtotal(120, 1)); // 120
console.log(calculateSubtotal(250, 0)); // 0

// Створіть функцію calculateDiscount(subtotal, isPremium), яка отримує попередню вартість замовлення та логічне значення зі статусом клієнта.
// Правила знижки:
// преміум клієнт із замовленням від 1000 включно отримує знижку 10%;
// преміум клієнт із меншим замовленням отримує знижку 5%;
// інші клієнти не отримують знижку, функція повертає 0;
// Функція повинна повертати суму знижки, а не ціну після знижки.

function calculateDiscount(subtotal, isPremium) {
  if (!isPremium || subtotal <= 0) {
    return 0;
  }

  if (isPremium && subtotal >= 1000) {
    return subtotal * 0.1;
  } else {
    return subtotal * 0.05;
  }
}

console.log(calculateDiscount(1200, true)); // 120
console.log(calculateDiscount(800, true)); // 40
console.log(calculateDiscount(1200, false)); // 0
console.log(calculateDiscount(0, true)); // 0

// Створіть функцію getDeliveryPrice(deliveryType). За допомогою switch поверніть вартість обраного способу доставки:

// "pickup" — 0;
// "standard" — 80;
// "express" — 150;
// будь-яке інше значення — -1.

// Значення -1 означає, що спосіб доставки не знайдено.

function getDeliveryPrice(deliveryType) {
  //   let massage;
  //   switch (deliveryType) {
  //     case 'pickup':
  //       massage = 0;
  //       break;
  //     case 'standard':
  //       massage = 80;
  //       break;
  //     case 'express':
  //       massage = 150;
  //       break;
  //     default:
  //       massage = -1;
  //   }
  //   return massage;

  switch (deliveryType) {
    case 'pickup':
      return 0;
    case 'standard':
      return 80;
    case 'express':
      return 150;
    default:
      return -1;
  }
}

console.log(getDeliveryPrice('pickup')); // 0
console.log(getDeliveryPrice('standard')); // 80
console.log(getDeliveryPrice('express')); // 150
console.log(getDeliveryPrice('drone')); // -1

//Етап 4 — Процес пакування

//Створіть функцію showPackingProgress(quantity), яка за допомогою циклу for послідовно виводить у консоль повідомлення для кожної одиниці товару.

//Наприклад, виклик showPackingProgress(3) повинен вивести:

//Пакуємо товар 1 з 3
//Пакуємо товар 1 з 3
//Пакуємо товар 2 з 3
//Пакуємо товар 3 з 3
//Якщо кількість менша або дорівнює нулю, функція повинна вивести повідомлення Немає товарів для
//  пакування і завершити роботу.

function showPackingProgress(quantity) {
  for (let i = 1; i <= quantity; i++) {
    console.log(`Пакуємо товар:${i} з ${quantity}`);
  }
  if (quantity <= 0) {
    console.log('Немає товарів для пакування');
    return;
  }
}
showPackingProgress(3);
showPackingProgress(1);
showPackingProgress(0);

function createOrderSummary(
  productName,
  price,
  quantity,
  isPremium,
  deliveryType
) {
  //price goods...
  const subtotal = calculateSubtotal(price, quantity);
  //check price
  if (subtotal === 0) {
    return 'order can not maches';
  }
  //get discount summ
  const discount = calculateDiscount(subtotal, isPremium);
  //get price delivery
  const deliveryPrice = getDeliveryPrice(deliveryType);
  //check validaty delive
  if (deliveryPrice === -1) {
    return 'nevidomiy metod delivery ';
  }
  //calcullate finall summ
  const total = subtotal - discount + deliveryPrice;
  //call function packing
  showPackingProgress();
  return `Товар: ${productName}. Кількість: ${quantity}. До сплати : ${total} ГРН.`;
}
console.log(createOrderSummary('Навушники', 250, 4, true, 'standard'));
// Товар: Навушники. Кількість: 4. До сплати: 980 грн.

console.log(createOrderSummary('Клавіатура', 800, 1, true, 'pickup'));
// Товар: Клавіатура. Кількість: 1. До сплати: 760 грн.

console.log(createOrderSummary('Миша', 500, 0, false, 'express'));
// Замовлення неможливо оформити

console.log(createOrderSummary('Монітор', 5000, 1, false, 'drone'));
// Невідомий спосіб доставки
