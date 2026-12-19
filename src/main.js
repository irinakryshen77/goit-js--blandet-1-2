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
