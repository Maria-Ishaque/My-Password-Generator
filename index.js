// let generateStr = document.getElementById("generateEl")

// generateStr.addEventListener('click', 
//     function () {
//   let length = document.getElementById("passwordEl").value;
//   let characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+';
//   let password = '';

//   for (let i = 0; i < length; i++) {
//     const randomIndex = Math.floor(Math.random() * characters.length);
//     password += characters[randomIndex];
 
//   }
//   let passwordStr = document.getElementById('password')

//   passwordStr.textContent = password;
  
//  console.log(passwordStr)
// });


let generateStr = document.getElementById("passwordEl")
let length = 12;

let characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+';
let allCharacters = characters
function createPassword(){
    let password = '';
    password +=  characters [Math.floor(Math.random() * characters.length)];
    while (length > password.length) {
      password +=  allCharacters [Math.floor(Math.random() * allCharacters.length)]
    generateStr.value = password;}

}