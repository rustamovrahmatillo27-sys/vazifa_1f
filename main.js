// vazifa-1

// const students = [
//     { name: "Quincy", percent: 96 },
//     { name: "Jason", percent: 84 },
//     { name: "Alexis", percent: 100 },
//     { name: "Sam", percent: 65 },
//     { name: "Katie", percent: 90 },
//     { name: "Anna", percent: 75 },
// ];

// function getGrade(percent) {
//     if (percent >= 85) return 5;
//     if (percent >= 70) return 4;
//     if (percent >= 60) return 3;
// }

// const studentsWithGrade = students.map((student) => ({
//     ...student, grade: getGrade(student.percent),
// }));

// function getNamesByGrade(students, grade) {
//     const filtered = students.filter((student) => student.grade === grade);
//     const names = filtered.map((student) => student.name);
//     return names;
// }

// console.log(studentsWithGrade);
// console.log(getNamesByGrade(studentsWithGrade, 5));

// ------------------------------------------------------------------------------

// vazifa-2

// const animals = ["dog", "chicken", "cat", "dog", "chicken", "chicken", "rabbit"];

// function countAnimals(animals) {
//     const result = animals.reduce((acc, animal) => {
//         if (acc[animal]) {
//             acc[animal]++;
//         } else {
//             acc[animal] = 1;
//         }
//         return acc;
//     }, {});

//     return result;
// }

// console.log(countAnimals(animals));

// ------------------------------------------------------------------------------

// vazifa-3

// const numbers = [1, 2, 3, 4, 5];

// function kvadrat(numbers) {
//     const result = numbers.map((i) => i * i);
//     return result;
// }

// console.log(kvadrat(numbers));

// ------------------------------------------------------------------------------

// vazifa-4

// const nums = [1, -4, 12, 0, -3, 29, -150];

// function musbatYigindi(nums) {
//     const filtered = nums.filter((i) => i > 0);

//     const result = filtered.reduce((sum, i) => sum + i, 0);

//     return result;
// }

// console.log(musbatYigindi(nums));

// ------------------------------------------------------------------------------

// vazifa-5

// function boshHarflar(str) {
//     const words = str.split(" ");
//     const result = words.map((i) => i[0]).join("");

//     return result;
// }

// console.log(boshHarflar("George Raymond Richard Martin"));

// ------------------------------------------------------------------------------

// vazifa-6

// const people = [
//     { name: "John", age: 13 },
//     { name: "Mark", age: 56 },
//     { name: "Rachel", age: 45 },
//     { name: "Nate", age: 67 },
//     { name: "Jennifer", age: 65 },
// ];

// function yoshFarqi(people) {
//     const sorted = [...people].sort((a, b) => a.age - b.age);

//     const result = sorted[sorted.length - 1].age - sorted[0].age;

//     return result;
// }

// console.log(yoshFarqi(people));

// ------------------------------------------------------------------------------

// vazifa-7

// const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9];

// function juftToq(arr) {
//     const juft = arr.filter((i) => i % 2 === 0);
//     const toq = arr.filter((i) => i % 2 !== 0);

//     return {
//         juft: juft,
//         toq: toq,
//     };
// }

// console.log(juftToq(arr));

// ------------------------------------------------------------------------------

// vazifa-8

// const numbers2 = [1, 2, 3, 2, 4, 1, 5, 3];

// function takrorlanmas(numbers) {
//     const result = numbers.reduce((acc, i) => {
//         if (!acc.includes(i)) {
//             acc.push(i);
//         }
//         return acc;
//     }, []);

//     return result;
// }

// console.log(takrorlanmas(numbers2));

// ------------------------------------------------------------------------------

// vazifa-9

// const products = [
//     { id: 3, name: "Phone", price: 500, rating: 4.5, discount: 10 },
//     { id: 1, name: "Laptop", price: 1200, rating: 4.9, discount: 15 },
//     { id: 2, name: "Mouse", price: 25, rating: 4.2, discount: 5 },
// ];

// function sortProducts(products) {
//     const id = [...products].sort((a, b) => a.id - b.id);
//     const name = [...products].sort((a, b) => a.name.localeCompare(b.name));
//     const price = [...products].sort((a, b) => a.price - b.price);
//     const rating = [...products].sort((a, b) => a.rating - b.rating);
//     const discount = [...products].sort((a, b) => a.discount - b.discount);

//     return { id, name, price, rating, discount };
// }

// console.log(sortProducts(products));

// ------------------------------------------------------------------------------

// vazifa-10

// function kuchliProduct(products) {
//     const sorted = [...products].sort((a, b) => b.rating - a.rating);
//     return sorted[0];
// }

// console.log(kuchliProduct(products));

// ------------------------------------------------------------------------------

// vazifa-11

// function arzonProduct(products) {
//     const sorted = [...products].sort((a, b) => a.price - b.price);
//     return sorted[0];
// }

// console.log(arzonProduct(products));

// ------------------------------------------------------------------------------

// vazifa-12

// function narxYigindi(products) {
//     const result = products.reduce((sum, product) => {
//         return sum + product.price;
//     }, 0);

//     return result;
// }

// console.log(narxYigindi(products));

// ------------------------------------------------------------------------------

// vazifa-13

// function productNomlari(products) {
//     const result = products.map((product) => product.name);
//     return result;
// }

// console.log(productNomlari(products));

// ------------------------------------------------------------------------------

// vazifa-14

// function productTopish(products, id) {
//     const result = products.find((product) => product.id === id);
//     return result;
// }

// console.log(productTopish(products, 5));

// ------------------------------------------------------------------------------

// vazifa-15

// let products2 = [
//     {
//         id: 6,
//         name: "Smartphone",
//         price: 12000,
//         rating: 4.5,
//         discount: 20,
//     },
//     {
//         id: 2,
//         name: "Acer",
//         price: 10000,
//         rating: 4.3,
//         discount: 10,
//     },
//     {
//         id: 1,
//         name: "Mac book",
//         price: 17000,
//         rating: 4.7,
//         discount: 40,
//     },
//     {
//         id: 4,
//         name: "HP",
//         price: 21000,
//         rating: 4.1,
//         discount: 30,
//     },
//     {
//         id: 5,
//         name: "Dell",
//         price: 35000,
//         rating: 4.9,
//         discount: 30,
//     },
// ];

// function ochirish(products) {
//     const result = products.filter((product) => product.id !== 4);
//     return result;
// }

// console.log(ochirish(products2));

// ------------------------------------------------------------------------------

// vazifa-16

// function harflar(str) {
//     const parts = str.split("");
//     const result = parts.every((i) => /[a-zA-Z]/.test(i));

//     return result;
// }

// console.log(harflar("Abdulaziz"));
// console.log(harflar("Abdulaziz123"));

// ------------------------------------------------------------------------------

// vazifa-17

// function truthyFalsy(arr) {
//     const truthy = arr.filter((i) => Boolean(i));
//     const falsy = arr.filter((i) => !i);

//     return {
//         truthy: truthy,
//         falsy: falsy,
//     };
// }

// console.log(truthyFalsy([false, 1, 10, "", null, "abdulaziz", 1.13, 0]));

// ------------------------------------------------------------------------------

// vazifa-18

// function sozUzunligi(str) {
//     const words = str.split(" ");
//     const result = words.map((i) => i.length);

//     return result;
// }

// console.log(sozUzunligi("Men Abdulaziz Programmernman"));

// ------------------------------------------------------------------------------

// vazifa-19

// function boshJoy(str) {
//     const parts = str.split("");
//     const result = parts.some((i) => i === " ");

//     return result;
// }

// console.log(boshJoy("Men Abdulaziz Programmernman"));

// ------------------------------------------------------------------------------

// vazifa-20

// function objectString(obj) {
//     const parts = Object.entries(obj);

//     const result = parts.map((i) => i.join(""));

//     return result;
// }

// console.log(objectString({ a: 2, b: 5, c: 7 }));

// ------------------------------------------------------------------------------

// vazifa-21

// function digitSum(son) {
//     if (son === 0) {
//         return 0;
//     }

//     return son % 10 + digitSum(Math.floor(son / 10));
// }

// console.log(digitSum(12345));

// ------------------------------------------------------------------------------

// vazifa-22

// const pupils = [
//     { name: "Elbek", percent: 95 },
//     { name: "Zafar", percent: 78 },
//     { name: "Aziz", percent: 83 },
//     { name: "Jasur", percent: 88 },
//     { name: "Bobur", percent: 66 },
//     { name: "Kamron", percent: 75 },
// ];

// function ortacha(pupils) {
//     const sum = pupils.reduce((acc, pupil) => {
//         return acc + pupil.percent;
//     }, 0);

//     return sum / pupils.length;
// }

// console.log(ortacha(pupils));

// ------------------------------------------------------------------------------

// vazifa-23

// function getGrade2(percent) {
//     if (percent >= 90 && percent <= 100) return 5;
//     if (percent >= 80 && percent < 90) return 4;
//     if (percent >= 70 && percent < 80) return 3;
//     return 2;
// }

// function gradeQoshish(pupils) {
//     const result = pupils.map((pupil) => ({
//         ...pupil,
//         grade: getGrade2(pupil.percent),
//     }));

//     return result;
// }

// console.log(gradeQoshish(pupils));

// ------------------------------------------------------------------------------

// vazifa-24

// function isPassed(pupils) {
//     const result = pupils.map((pupil) => ({
//         ...pupil,
//         isPassed: pupil.percent >= 70,
//     }));

//     return result;
// }

// console.log(isPassed(pupils));

// ------------------------------------------------------------------------------

// vazifa-25

function imtihon(pupils) {
    const result = pupils.reduce((acc, pupil) => {
        if (pupil.percent >= 70) {
            acc.passed++;
        } else {
            acc.failed++;
        }

        return acc;
    }, {
        passed: 0,
        failed: 0,
    });

    return result;
}

console.log(imtihon(pupils));

