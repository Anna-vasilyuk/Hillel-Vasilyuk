//ДЗ-10 Функція generateList
//Написати функцію generateList(array), яка приймає масив із чисел та масивів чисел (наприклад [1,2,3]) і генерує список з елементів:
//Якщо ж у масиві зустрічається масив (наприклад, [1,2, [1.1,1.2,1.3], 3]) то робити вкладений список. Для перевірки масиву використовуйте Array.isArray()
const array = [1, 2, [1.1, 1.2, 1.3], 3];

function generateList(array) {
  const ulList = document.createElement("ul");

  array.forEach((item) => {
    const liList = document.createElement("li");

    if (Array.isArray(item)) {
      liList.append(generateList(item));
    } else {
      liList.textContent = item;
    }
    ulList.append(liList);
  });
  return ulList;
}
document.body.append(generateList(array));
