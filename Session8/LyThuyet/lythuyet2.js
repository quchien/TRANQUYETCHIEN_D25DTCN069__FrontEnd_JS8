const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

for(let i=0; i < numbers.length; i++) {
    if (number[i] === 9) {
        break;
    }
    console.log(numbers[i]);
}

// su dung forEach
numbers.forEach((numbers, ) => {
    console.log(numbers, indexedDB, array);
});

//bai toan loc cac phan tu trong numbers co gia tri chan va tra ve 1 mang chua cac phan tu chan do
for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] % 2 === 0) {
        nowAray.prush(numbers[i]);
    }
}
console.log("danh sach cac phan tu chan ", nowAray);

// su dung filler: su dung de duyet qua cac phan tu cua mang; xu ly logic theo dieu kien va tra ve "1 mang moi"
//co cac phan tu thoa man dieu kien
// const newNumbers = numbers.filter(element) => {
//  return element % 2 === 0;
// });

const newNumbers = numbers.fillter((element) => element % 2 !== 0);

console.log("newNumbers: ", newNumber);

// every 
const scores = [8, 9, 10, 10, 8];

//Bai toan: kiem tra xem lop CNTT4 co phai la lop hoc tot khong? (dieu kien tat ca >= 8)

const checkResult = (scores) => {
    for (let i = 0; i < scores.length; i++) {
        if (scores[i] < 8) {
            return false;
        }
    }

    return true;
};

console.log("checkResult: ", checkResult(scores));

// every: Duyet qya cac phan tu cua mang; kiem tra dieu kien
// (Neu chi can 1 phan tu sai thi tra ve false, tat ca deu dung tra ve true)

const resultCheck = scores.every((element) => element >= 8);
console.log("resultcheck: ", resultCheck);

// some: duyet qua cac phan tu cua mang; kiem tra dieu kien 
// (Neu chi can 1 phan tu dung thi tra ve true, tra ve false khi tat ca dieu kien deu sai)
scores.some((element) => element < 8);

// reduce

let total = 0;
for (let i = 0; i < numbers.length; i++) {
    total += numbers[i];
}

// khi i = 0 => total = 0 + 1 = 1
// khi i = 1 => total = 1 + 2 = 3

// cong thuc

console.log("Total: ", total);

numbers.reduce((previousValue, currentValue) => {
    return previousValue + currentValue;
});

console.log("newTotal: ", newTotal);





