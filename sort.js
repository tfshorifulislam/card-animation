const users = [
    { name: 'A', age: '20' },
    { name: 'G', age: '10' },
    { name: 'H', age: '22' },
    { name: 'E', age: '45' },
    { name: 'F', age: '50' },
    { name: 'B', age: '30' },
    { name: 'D', age: '35' },
    { name: 'C', age: '33' },

]

const sortUsers = users.sort((a, b) => a.name - b.name)
// console.log(sortUsers)

const arr = [1,2,3,4];
const sum = arr.reduce((a, b) => a + b, 0);

console.log(sum);