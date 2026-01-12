// console.log("Hello world start");


// fetch command se hum github users ki information ko display kara sakte h api ka use karke

// const p1 = fetch("https://api.github.com/users");

// const p2 = p1.then((response) => {
//     return response.json();    // hume response ko js object me convert karna padega or bo hoga json method se or bo promise return karega
// })

// p2.then((data) => {
//     console.log(data);
// })


// we will not use the above method instead we will use chaining of promises

// fetch("https://api.github.com/users")
//     .then((response) => {

//         if(!response.ok){          // agar response ok nhi h to hum error throw karenge
//             throw new Error("Data is not present in server");   
//         }

//         return response.json();    // hume response ko js object me convert karna padega or bo hoga json method se or bo promise return karega
//     })
//     .then((data) => {
//         // console.log(data);  

//         // yaha hume data mil gaya ab hum is data ka use kar sakte hume image display karna h to hum image create karenge or usme src attribute me data se image url denge

//         const parent = document.querySelector("#first");

//         for (let i = 0; i < data.length; i++) {
//             const image = document.createElement("img");
//             image.src = data[i].avatar_url;
//             image.style.height = "100px";
//             image.style.width = "100px";

//             parent.append(image);
//         }

//     })
//     .catch((error) => {       // agar koi error aata h ya api link galat h tho hum error ko catch kar sakte h
//         const parent = document.querySelector("#first");
//         parent.textContent = error.message;           // error tabhi display hoga jab internet down, server down , DNS down hoga
//     })



// console.log("Hello world end");


// humne promise ko consume karna tho sekh liya now ab hum promise ko create karna sekhenge

// const p1 = new Promise((resolve, reject) => {

//     resolve({
//         name: "John",
//         age: 21,
//         address: "mathura"
//     });

// });

// p1.then((response) => {
//     console.log(response)
// }).catch((error) => {
//     console.log(error);
// })






// const j1 = {
//     name: "John",
//     age: 21,
//     address: "mathura"
// }

// // now we will convert this js object into json format 

// const jsonFormat = JSON.stringify(j1);

// console.log(jsonFormat);





// this is json format

// const jsonFormat = `{      
//     "name": "John",
//     "age": 21,
//     "address": "mathura"
// }`;

// // now we will convert this json format into js object

// const jsObject = JSON.parse(jsonFormat);
// console.log(jsObject); 









// we will we solving one callback hell problem using promises

// zomato application

const orderDetail = {
    orderId: 123123,
    food:["Pizza","biryani","coke"],
    cost: 620,
    customer_name: "Rohit",
    customer_location: "Dwarka",
    restaurant_location: "Delhi"
}

function placedOrder(orderDetail){
    console.log(`${orderDetail.cost} Payment is in progress`);

    return new Promise((resolve, reject)=>{
        setTimeout(()=>{

            if(Math.random() > 0.1) {
                console.log("Payment is received and order get placed");
                orderDetail.status = true;
                resolve(orderDetail);
            }
            else {
                reject("payment is failed")
            }

        },3000)
    })
    
}



function preparingOrder(orderDetail){
    console.log(`Your food preparation started of ${orderDetail.food}`);

    return new Promise((resolve, reject)=>{
        setTimeout(()=>{

            if(Math.random() > 0.05) {
                console.log("Your order is now prepared");
                orderDetail.token = 123;
                resolve(orderDetail);
            }
            else {
                reject("food item is not present at restaurant");
            }
            
        },3000);
    })
}


function pickupOrder(orderDetail){
    console.log(`Delivery boy is on way to pickup order from ${orderDetail.restaurant_location} `);

    return new Promise((resolve, reject)=>{
        setTimeout(()=>{

            if(Math.random() > 0.05) {
                console.log("I have picked up the order");
                orderDetail.received = true;
                resolve(orderDetail);
            }
            else {
                reject("delivery boy unable to reach restaurant");
            }

        },3000);
    })
}


function deliverOrder(orderDetail){
    console.log(`I am on my way to deliver order ${orderDetail.customer_location}`);

    return new Promise((resolve, reject)=>{
        setTimeout(()=>{
        console.log("Order delivered succesfully");
        orderDetail.delivery = true;
        resolve(orderDetail);
        },3000)
    })
}

placedOrder(orderDetail)
    .then((orderDetail) => preparingOrder(orderDetail))
    .then((orderDetail) => pickupOrder(orderDetail))
    .then((orderDetail) => deliverOrder(orderDetail)) 
    .then((orderDetail) => {
        console.log(orderDetail);
    })
    .catch((error) => {
        console.log("Error occured: ", error);
    })
    .finally(() => {
        console.log("i am doing clean up activity");
    });



// this is only for learing purpose we will not use this method in real life application we will use async await method to solve callback hell problem

