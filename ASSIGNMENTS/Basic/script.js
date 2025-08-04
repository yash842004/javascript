
// console.log(number1 + number2);

// function addition(){

//     let number1 = 10;
//     let number2 = 2;
//     console.log(number1+number2);
// }

// addition();


// {
//     var number1 = 10; // not scope specific
//     let number2 = 20; // scope specific
//     const number3 = 100; // scope specific
// }



// var data = 10.5;
// console.log(typeof(data));



// var x
// console.log(x);


// var arr = [10,32,43];
// console.log(typeof(arr));


// let firstName = "Yash";
// let lastName = "xyz";
// let name = firstName + lastName;
// console.log(name[0]);
// console.log(firstName.toLocaleUpperCase());
// let email = "sf@.com";
// console.log(email.indexOf("@"));
// console.log(firstName.replace("yash", "raj")); // can not change the orignal value


// SPLITE 

// console.log(firstName.toLowerCase());

// console.log(firstName.charAt(3)); // index at char
// console.log(firstName.length);
// console.log(firstName.concat("raj")); // add name 
// console.log(firstName.slice(0,2)); // 'Ya' -> output
// console.log(firstName.match('a')); // it provide the index position.
// console.log(firstName.matchAll('Ya'));
// console.log(firstName.substring(1,2)); // include one and last index is not included

// const title = "java";
// const author = "raj"

// const result = `the book ${title} is writen by ${author}`;
// console.log(result);



// let player = ['rohit', 'sbhubam', 'virate', 'rohan'];
// console.log(player);
// console.log(player.join('; '));

// let coaches = ['gautam', 'rahul'];
// let team = player.concat(coaches); // corrected 'concate' to 'concat'
// console.log(team);

// let sizeOfArray = player.length;
// console.log(sizeOfArray);
// console.log(player.slice(1,3)); // not include last index;
// console.log(player.pop());
// console.log(player.push("rajkumar"));
// console.log(player);
// let removePlayer = player.splice(1,2); // removed element it from array;
// console.log(player);
// console.log(removePlayer);
// console.log()



// let age = 25;
// console.log(age == 25); // true
// console.log(age == "25"); // true(loose comparison)
// console.log(age === "25"); // false -> it chackers datatypes (strict comparison)

// let number = '100';
// number = Number(number);
// console.log(typeof(number));

// let data = 'hello';
// data =Number(data);
// console.log(typeof(data));
// console.log(data); // output Nan not a number 
// let b = Boolean(''); // only 0 and '' is false.
// console.log(b);



// function greet(name = "guest") {
//     console.log(`good afternoon ${name}`);
// }
// greet();

// const greet1 = function (name) { // function expression.
//     console.log(`good afternoon ${name}`);

// }

// greet1("raj");

// function hoisting -> only with greet() type function.




// function calculateTotalWithTax(prices) {
//     const taxRate = 0.18;
//     let total = 0;
//     for (let i = 0; i < prices.length; i++) {
//         total += prices[i] + (prices[i] * taxRate);
//     }

//     return total;
// }

// const products = [100, 200, 300];
// const totalAmount = calculateTotalWithTax(products);

// console.log("Total with tax:", totalAmount.toFixed(2));





// function EvenNumber(){

//     let evenNumber = [];

//     for(let i = 0; i < arrayOfNumber.length; i++){

//         if(arrayOfNumber[i] % 2 === 0)
//             evenNumber.push(arrayOfNumber[i]);
//     }
//     console.log(evenNumber);
// }
// Evennumber();


// function OddNumber() {

//     let oddNumber = [];

//     for (let i = 0; i < arrayOfNumber.length; i++) {

//         if (arrayOfNumber[i] % 2 !== 0)
//             oddNumber.push(arrayOfNumber[i]);
//     }
//     console.log(oddNumber);
// }

// OddNumber();


// function DivisableByThreeButNotTwo() {

//     let result = [];

//     for (let i = 0; i < arrayOfNumber.length; i++) {
//         if (arrayOfNumber[i] % 2 !== 0 && arrayOfNumber[i] % 3 === 0)
//             result.push(arrayOfNumber[i]);
//     }
//     console.log(result);
// }
// DivisableByThreeButNotTwo();


// function duplicateNumber() {
// var arrayOfNumber = [12, 54, 3, 4, 5, 14, 21, 3, 4];

//     let result = [];

//     for(let i = 0; i < arrayOfNumber.length;i++){

//         for(let j =i+ 0; j < arrayOfNumber.length;j++){

//                 j++;
//                 if(arrayOfNumber[i] === arrayOfNumber[j]){
//                     result.push(arrayOfNumber[i]);
//                     break;
//                 }

//         }

//     }
//     console.log(result);

// }

// duplicateNumber();


// function removeWhiteSpace(name) {
//     return name.split(' ').join('');
// }

// let names = "a bd  ge";
// let output = removeWhiteSpace(names);
// console.log(output);

// function CheckRotation(name1, name2) {

//     if (name1.length === name2.length) {
//         return name1 === name2.split('').reverse().join('');
//     }
//     return 'no match';
// }

// console.log(CheckRotation('yash', 'hsay'));
// console.log(CheckRotation('yash', 'hsy'));


// const area = () => {

// }

// function sayHello(name, lastname) {
//     console.log(`Hello  ${name} last name is ${lastname}`);
// }

// function doHomework(subject, callback) {
//     console.log("I am doing my " + subject + " homework.");
//     callback("Rahul", "Kumar");
// }

// doHomework("Math", sayHello);



// function getMarks(mark){
//     console.log(`marks is ${mark}`)
// }

// function student(name,callback){
//     console.log(`name of the student is ${name}`)

//     callback(40);
// }

// student("rohan",getMarks);

// let user = {
//     name : "rohan",
//     roll_no:434,
//     blogs:['a','g','h'],


//     login :function(){
//         console.log(this.name+" logged in")

//     },

//     logout :() =>{
//         console.log(user.name+" logged out") // can not use this in arrow function.

//     }

// };

// console.log(user.blogs[0]);


// user.name="raj";
// console.log(user);

// const key="name";
// console.log(user.key);
// console.log(user.login())
// console.log(user.logout())



// const blog1 = {
//     title: "JavaScript",
//     author: "a1",
//     content: " JS",
//     isPublic: false,
//     Public: function () {
//         this.isPublic = true;
//     },
//     Unpublic: function () {
//         this.isPublic = false;
//     },
//     getDetails: function () {
//         return {
//             title: this.title,
//             author: this.author,
//             content: this.content
//         };
//     }
// };

// const blog2 = {
//     title: "Node.js",
//     author: "b1",
//     content: "JS",
//     isPublic: false,
//     Public: function () {
//         this.isPublic = true;
//     },
//     Unpublic: function () {
//         this.isPublic = false;
//     },
//     getDetails: function () {
//         return {
//             title: this.title,
//             author: this.author,
//             content: this.content
//         };
//     }
// };

// const blog3 = {
//     title: "Frontend",
//     author: "c1",
//     content: "HTML/CSS ",
//     isPublic: false,
//     Public: function () {
//         this.isPublic = true;
//     },
//     Unpublic: function () {
//         this.isPublic = false;
//     },
//     getDetails: function () {
//         return {
//             title: this.title,
//             author: this.author,
//             content: this.content
//         };
//     }
// };

// blog1.Public();
// blog3.Public();

// const blogs = [blog1, blog2, blog3];

// const publicBlogs = [];
// const unpublicBlogs = [];

// for (let i = 0; i < blogs.length; i++) {
//     if (blogs[i].isPublic) {
//         publicBlogs.push(blogs[i]);
//     } else {
//         unpublicBlogs.push(blogs[i]);
//     }
// }

// console.log("Public Blogs");
// for (let i = 0; i < publicBlogs.length; i++) {
//     console.log(publicBlogs[i].getDetails());
// }

// console.log(" Unpublic Blogs ");
// for (let i = 0; i < unpublicBlogs.length; i++) {
//     console.log(unpublicBlogs[i].getDetails());
// }



// function Blog(title, author, content) {
//     this.title = title;
//     this.author = author;
//     this.content = content;
//     this.isPublic = false;

//     this.Public = function () {
//         this.isPublic = true;
//     };

//     this.Unpublic = function () {
//         this.isPublic = false;
//     };

//     this.getDetails = function () {
//         return {
//             title: this.title,
//             author: this.author,
//             content: this.content
//         };
//     };
// }


// const blog1 = new Blog("JavaScript", "a1", "JS");
// const blog2 = new Blog("Node.js", "b1", "JS");
// const blog3 = new Blog("Frontend", "c1", "HTML/CSS");

// blog1.Public();
// blog3.Public();


// const blogs = [blog1, blog2, blog3];
// const publicBlogs = [];
// const unpublicBlogs = [];

// for (let i = 0; i < blogs.length; i++) {
//     if (blogs[i].isPublic) {
//         publicBlogs.push(blogs[i]);
//     } else {
//         unpublicBlogs.push(blogs[i]);
//     }
// }


// console.log("Public Blogs");
// for (let i = 0; i < publicBlogs.length; i++) {
//     console.log(publicBlogs[i].getDetails());
// }

// console.log("Unpublic Blogs");
// for (let i = 0; i < unpublicBlogs.length; i++) {
//     console.log(unpublicBlogs[i].getDetails());
// }



// function Blog(title, content, author) {
//     this.title = title;
//     this.content = content;
//     this.author = author;
//     this.isPublished = false;

//     this.publish = function () {
//         this.isPublished = true;
//     };

//     this.unpublish = function () {
//         this.isPublished = false;
//     };

//     this.getDetails = function () {
//         return {
//             title: this.title,
//             author: this.author,
//             content: this.content,
//             isPublished: this.isPublished
//         };
//     };
// }


// const user = {
//     username: "yash",
//     isLoggedIn: false,
//     blogs: [],

//     login: function () {
//         this.isLoggedIn = true;
//         console.log(`${this.username} logged in.`);
//     },

//     logout: function () {
//         this.isLoggedIn = false;
//         console.log(`${this.username} logged out.`);
//     },

//     createBlog: function (title, content) {
//         if (!this.isLoggedIn) {
//             console.log("Login required to create blog.");
//             return;
//         }
//         const blog = new Blog(title, content, this.username);
//         blog.publish();
//         this.blogs.push(blog);
//         console.log(`Blog "${title}" published.`);
//     },

//     unpublishBlogByTitle: function (title) {
//         for (let i = 0; i < this.blogs.length; i++) {
//             if (this.blogs[i].title === title) {
//                 this.blogs[i].unpublish();
//                 console.log(`Blog "${title}" unpublished.`);
//                 return;
//             }
//         }
//         console.log(`No blog found with title "${title}".`);
//     },

//     listAllBlogs: function () {
//         if (this.blogs.length === 0) {
//             console.log("No blogs available.");
//             return;
//         }
//         for (let i = 0; i < this.blogs.length; i++) {
//             const b = this.blogs[i];
//             console.log(`${i + 1}. "${b.title}" by ${b.author} - ${b.isPublished ? "Published" : "Unpublished"}`);
//         }
//     },

//     searchBlogs: function (keyword) {
//         console.log(`Search results for "${keyword}":`);
//         for (let i = 0; i < this.blogs.length; i++) {
//             const b = this.blogs[i];
//             if (b.title.includes(keyword) || b.content.includes(keyword)) {
//                 console.log(`- "${b.title}" by ${b.author}`);
//             }
//         }
//     },

//     countPublishedBlogs: function () {
//         let count = 0;
//         for (let i = 0; i < this.blogs.length; i++) {
//             if (this.blogs[i].isPublished) {
//                 count++;
//             }
//         }
//         console.log(`Total published blogs: ${count}`);
//         return count;
//     }
// };


// user.login();
// user.createBlog("JavaScript Basics", "Learn JS");
// user.createBlog("React Guide", "Learn React.");
// user.listAllBlogs();
// user.searchBlogs("React");
// user.unpublishBlogByTitle("React Guide");
// user.listAllBlogs();
// user.countPublishedBlogs();
// user.logout();


// const players = ["Rohit", "Virat", "Shubham", "Rahul", "Hardik"];
// let tableBody = document.getElementById("tableBody");

// for (let i = 0; i < players.length; i++) {
//     tableBody.innerHTML +=
//         "<tr>" +
//             "<td>" + (i + 1) + "</td>" +
//             "<td>" + players[i] + "</td>" +
//         "</tr>";
// }


// const messages = [
//     "Player list loaded successfully.",
//     "Failed to load player stats.",
//     "All players are active. success",
//     "Some player data is missing. error"
// ];

// let messageContainer = document.getElementById("messageContainer");

// for (let i = 0; i < messages.length; i++) {
//     let p = document.createElement("p");
//     p.innerText = messages[i];

//     if (messages[i].toLowerCase().includes("error")) {
//         p.className = "error";
//     } else if (messages[i].toLowerCase().includes("success")) {
//         p.className = "success";
//     }

//     messageContainer.appendChild(p);
// }

// const displayButton = document.querySelector('.buttonDisplay')

// const nameTxt = document.querySelector('.nameTxt')
// const displaydiv = document.querySelector('.nameDiv')
// displayButton.addEventListener('click',()=>{


//     display();
// })


// const display = function(){
//        let name = nameTxt.value;
//     displaydiv.innerText=name;
// }


// const inputTxt = document.querySelector('.inputTxt')
// const outputTxt = document.querySelector('.outputTxt')

// inputTxt.addEventListener('input',(event)=>{
//     outputTxt.value=event.target.value;
//     outputTxt.setAttribute('style','color:orange')
// })

// const userBtn = document.querySelector(".userBtn");

// userBtn.addEventListener('click', (event) => {
//     fetchUser(event);
// });

// let users;
// const fetchUser = async (event) => {
//     try {
//         const response = await fetch('https://dummyjson.com/users');
//         if (response.ok) {
//             const data = await response.json();
//             users = data.users;
//             console.log(data.users[0]);
//         } else {
//             console.log("Error: Response was not ok");
//         }
//     } catch (error) {
//         console.log("Error fetching users:", error);
//     }
// };


async function fetchTodos() {
  try {
    const response = await fetch('https://dummyjson.com/todos');
    const data = await response.json();
    const todos = data.todos;

    const tableBody = document.querySelector('#todoTable tbody');
    

    todos.forEach(todo => {
      const row = document.createElement('tr');

      row.innerHTML = `
        <td>${todo.id}</td>
        <td>${todo.todo}</td>
        <td>${todo.completed ? "Yes" : "No"}</td>
        <td>${todo.userId}</td>
      `;

      tableBody.appendChild(row);
    });
  } catch (error) {
    console.error("Error fetching todos:", error);
  }
}
