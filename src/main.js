function calculateSubtotal(price, quantity) {

    if ( price <= 0 || quantity <= 0) {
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