"use strict";

/*Створи масив «Список покупок». Кожен елемент масиву є об'єктом, який містить назву продукту,
кількість і куплений він чи ні, ціну за одиницю товару, сума.
Написати кілька функцій для роботи з таким масивом:

- Виводити весь список на екран таким чином, щоб спочатку йшли продукти,
що ще не придбані, а потім - ті, що вже придбали.*/

let arrFoods = [
  {
    name: "apple",
    amount: 3,
    isBought: true,
    price: 45,
    total: 135,
  },
  {
    name: "cheese",
    amount: 1,
    isBought: true,
    price: 150,
    total: 150,
  },
  {
    name: "chocolate",
    amount: 3,
    isBought: false,
    price: 95,
    total: 285,
  },
  {
    name: "meat",
    amount: 2,
    isBought: true,
    price: 150,
    total: 300,
  },
  {
    name: "pineapple",
    amount: 1,
    isBought: false,
    price: 74,
    total: 74,
  },
];

console.log(arrFoods);

function displayList() {
  const sorted = [...arrFoods].sort((a, b) => a.isBought - b.isBought);

  sorted.forEach((item) => {
    const status = item.isBought ? "✓" : " ";
    console.log(`[${status}] ${item.name}`);
  });
}

displayList();

// - Покупка продукту. Функція приймає назву продукту і відзначає його як придбаний.

function buyProduct(name) {
  const product = arrFoods.find(
    (item) => item.name.toLowerCase() === name.toLowerCase(),
  );

  if (product) {
    if (product.isBought) {
      console.log(`Товар "${name}" вже був куплений раніше.`);
    } else {
      product.isBought = true;
      console.log(`Ви купили: ${product.name}`);
    }
  } else {
    console.log(`Товару "${name}" немає у списку.`);
  }
}

buyProduct("Milk");
displayList();
buyProduct("CHOCOLATE");
displayList();
buyProduct("apple");
displayList();

// Видалення продукту зі списку (видалення повинно проводитися шляхом створення нового масиву, в якому продукт, що ми шукаємо, буде відсутнім)

function removeProduct(nameToRemove) {
  const newList = arrFoods.filter(
    (item) => item.name.toLowerCase() !== nameToRemove.toLowerCase(),
  );

  if (newList.length === arrFoods.length) {
    console.log(`\nТовар "${nameToRemove}" не знайдено, нічого не видалено.`);
  } else {
    console.log(`\nТовар "${nameToRemove}" успішно видалено зі списку.`);
  }

  return newList;
}

console.log(arrFoods);

const updatedList = removeProduct("cheese");

console.table(updatedList);

/*Додавання покупки в список.Враховуй, що при додаванні покупки з уже існуючим в списку продуктом,
необхідно збільшувати кількість в існуючій покупці, а не додавати нову.
При цьому також повинна змінитися сума, наприклад, якщо ціна за одиницю 12, а кількості товарів стало 2, то сума буде 24.*/

function addProduct(name, amount, price) {
  const existingProduct = arrFoods.find(
    (item) => item.name.toLowerCase() === name.toLowerCase(),
  );

  if (existingProduct) {
    existingProduct.amount += amount;

    existingProduct.isBought = true;

    existingProduct.total = existingProduct.amount * existingProduct.price;
    console.log(
      `Кількість товару "${existingProduct.name}" збільшено. Нова кількість: ${existingProduct.amount}`,
    );
  } else {
    const newProduct = {
      name: name,
      amount: amount,
      isBought: true,
      price: price,
      total: amount * price,
    };
    arrFoods.push(newProduct);
    console.log(`Товар "${name}" додано до списку.`);
  }
}

addProduct("chocolate", 2, 95);
addProduct("orange", 4, 60);
console.log(arrFoods);

// Підрахунок суми всіх продуктів (враховуючи кількість кожного) в списку.

function calculateTotalSum(list) {
  const totalSum = list.reduce((accumulator, item) => {
    return accumulator + item.total;
  }, 0);

  console.log(`Загальна сума всіх товарів у списку: ${totalSum} грн`);
  return totalSum;
}

calculateTotalSum(arrFoods);

// Підрахунок суми всіх (не) придбаних продуктів.

function calculateSumByStatus(list) {
  const result = list.reduce(
    (acc, item) => {
      if (item.isBought) {
        acc.bought += item.total;
      } else {
        acc.notBought += item.total;
      }
      return acc;
    },
    { bought: 0, notBought: 0 },
  ); 

  console.log(`Сума придбаних продуктів: ${result.bought} грн`);
  console.log(`Сума ще НЕ придбаних продуктів: ${result.notBought} грн`);

  return result;
}

calculateSumByStatus(arrFoods);

/*Показання продуктів в залежності від суми, (від більшого до меншого / від меншого до більшого,
в залежності від параметра функції, який вона приймає)*/

// Параметр direction: 'asc' — від меншого до більшого, 'desc' — від більшого до меншого
function showSortedByTotal(direction = 'desc') {
  // Створюємо копію масиву, щоб не зіпсувати оригінал
  const sortedList = [...arrFoods].sort((a, b) => {
    if (direction === 'asc') {
      return a.total - b.total; // Від меншого до більшого
    } else {
      return b.total - a.total; // Від більшого до меншого
    }
  });

  console.log(`--- Сортування за сумою (${direction === 'asc' ? 'зростання' : 'спадання'}) ---`);
  sortedList.forEach(item => {
    console.log(`${item.name.padEnd(10)} | Сума: ${item.total} грн`);
  });
}

// Перевірка:
showSortedByTotal('desc'); // Від найдорожчих позицій до найдешевших
showSortedByTotal('asc');  // Від найдешевших до найдорожчих