// prototype & classes in js

// const obj = {
//     name: "John",
//     age: 30,
//     greet: function() {
//         console.log("hello ji");
//     }
    
// };

// // console.log(obj.age);
// // obj.greet();


// const obj2 = {
//     account: 30
// }


// obj2.__proto__ = obj;

// console.log(obj2.name);



// const obj1 = {
//     name: abhi,
//     age: 19,
//     greet: function() {
//         console.log(`Hello ${this.name}`)
//     }
// }

// const obj2 = {
//     name: anuj,
//     age: 19,
//     greet: function() {
//         console.log(`Hello ${this.name}`)
//     }
// }




// class


class Person{
    constructor(name,age) {
        this.name = name;
        this.age = age
    }

    sayHi(){
        console.log(`Hi ${this.name}`);
    }
}

const person1 = new Person("abhi",21);
const person2 = new Person("anuj",31);

console.log(person2.name); //this

