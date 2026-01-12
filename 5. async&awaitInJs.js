/* async & await in JavaScript :
        - ye concept bhaut jada important hai  or  isse hame sekhne ko milega ki hum promise ko easily handle kese kar sakte hai.

*/

// async function greet() {      // async ka prayog hum function ke aage karte hai. aap bta rhe h ki ye function asynchronous function hai.
//     return "abhi";            // async function always return a promise.
// }

// const response = greet();
// // console.log(response); 

// response.then((data) => {    // promise ko consume karne ke liye then ka use karte hai.
//     console.log(data);
// })
// .catch((error) => {
//     console.log("Error: ", error);
// });




// async function github() {                     // jab bhi await ka use kare tho kisi async function ke andar hi use kare. varna aap khule me karte h tho aapka program freeze ho sakta hai.
//     console.log("hello world");
//     const response = await fetch("https://api.github.com/users");
//     const data = await response.json();
//     console.log(data);
// }

// github();

// console.log("hello ji kese ho");




// now we will make a small project using this.

// async function github() { 
    
//     try {
//         const response = await fetch("https://api.github.com/users");
//         if(!response.ok) {
//             throw new error("Failed to fetch data");
//         }    

//         const data = await response.json();
//         // console.log(data);
    
//         const parent = document.getElementById("first");

//         for(let user of data) {

//             const element = document.createElement("div");
//             element.classList.add("user-card");

//             const img = document.createElement("img");
//             img.src = user.avatar_url;

//             const userName = document.createElement("h2");
//             userName.textContent = user.login;

//             const profileLink = document.createElement("a");
//             profileLink.href = user.html_url;
//             profileLink.textContent = "Visit Profile";

//             element.append(img, userName, profileLink); 
//             parent.append(element);

//         }

//     } catch (error) {
//         console.log("Error: ", error);
//     }        

// }

// github();









// now we will make the previous ordering project using async & await.


// const orderDetail = {
//     orderId: 123123,
//     food:["Pizza","biryani","coke"],
//     cost: 620,
//     customer_name: "Rohit",
//     customer_location: "Dwarka",
//     restaurant_location: "Delhi"
// }

// function placedOrder(orderDetail){
//     console.log(`${orderDetail.cost} Payment is in progress`);

//     return new Promise((resolve, reject)=>{
//         setTimeout(()=>{

//             if(Math.random() > 0.1) {
//                 console.log("Payment is received and order get placed");
//                 orderDetail.status = true;
//                 resolve(orderDetail);
//             }
//             else {
//                 reject("payment is failed")
//             }

//         },3000)
//     })
    
// }



// function preparingOrder(orderDetail){
//     console.log(`Your food preparation started of ${orderDetail.food}`);

//     return new Promise((resolve, reject)=>{
//         setTimeout(()=>{

//             if(Math.random() > 0.05) {
//                 console.log("Your order is now prepared");
//                 orderDetail.token = 123;
//                 resolve(orderDetail);
//             }
//             else {
//                 reject("food item is not present at restaurant");
//             }
            
//         },3000);
//     })
// }


// function pickupOrder(orderDetail){
//     console.log(`Delivery boy is on way to pickup order from ${orderDetail.restaurant_location} `);

//     return new Promise((resolve, reject)=>{
//         setTimeout(()=>{

//             if(Math.random() > 0.05) {
//                 console.log("I have picked up the order");
//                 orderDetail.received = true;
//                 resolve(orderDetail);
//             }
//             else {
//                 reject("delivery boy unable to reach restaurant");
//             }

//         },3000);
//     })
// }


// function deliverOrder(orderDetail){
//     console.log(`I am on my way to deliver order ${orderDetail.customer_location}`);

//     return new Promise((resolve, reject)=>{
//         setTimeout(()=>{
//         console.log("Order delivered succesfully");
//         orderDetail.delivery = true;
//         resolve(orderDetail);
//         },3000)
//     })
// }


// async function ordering() {

//     try {
//         const response1 = await placedOrder(orderDetail);
//         const response2 = await preparingOrder(response1);
//         const response3 = await pickupOrder(response2);
//         const response4 = await deliverOrder(response3);

//         console.log(response4);
//     } 
//     catch (error) {
//         console.log("Error occured: ", error);
//     }   
// }

// ordering();




// another case study of async & await :

async function userDetails() {
    
    // const comment = await fetch("userComment");
    // const photos = await fetch("userPhotos");
    // const chats = await fetch("userChats");

    const [comment, photos, chats] = await Promise.all([      // when we have multiple promises in parellel then we use Promise.all to handle them together.
        fetch("userComment"),
        fetch("userPhotos"),
        fetch("userChats")
    ]);
} 




