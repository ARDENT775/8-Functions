function averageEvenNumbers(arr) {
  if (arr.length === 0) {
    console.log("Не передали числа");
    return;
  }

  const evenNumbers = arr.filter(num => num % 2 === 0);

  if (evenNumbers.length === 0) {
    console.log("Четных чисел нет");
    return;
  }

  const sum = evenNumbers.reduce((acc, num) => acc + num, 0);

  const average = sum / evenNumbers.length;

  console.log("Среднее арифметическое чётных чисел:", average);
}


averageEvenNumbers([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]);

