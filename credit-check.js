'use strict';

console.log("=== Проверка на кредит ===");


const ageInput = prompt('Введите ваш возраст:');
const incomeInput = prompt('Введите ваш доход (₽):');
const arrearsInput = prompt('Есть ли просроченные платежи? (да/нет):');


const age = Number(ageInput);
const income = Number(incomeInput);
const arrears = arrearsInput === 'да' ? true : false;


console.log(`Ваш возраст: ${age}, Ваш доход: ${income} ₽, Просрочки: ${arrears}`);

if (age >= 21 && age <= 65 && income > 50000 && !arrears) {
  console.log('Кредит одобрен!');
} else {
  console.log('Кредит отклонён');


  if (age < 21 || age > 65) {
    console.log('Причина отказа: Возраст должен быть от 21 до 65 лет');
  }
  if (income <= 50000) {
    console.log('Причина отказа: Доход должен быть больше 50 000 ₽');
  }
  if (arrears) {
    console.log('Причина отказа: Есть просроченные платежи');
  }
}