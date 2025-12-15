let storedusername = "admin" ;
let storedpassword = "123456789";

let inputusername = prompt("Enter a username");
let inputpassword = prompt("Enter a password");

if(storedusername === inputusername && storedpassword === inputpassword){
    console.log("Login Successful");
}
else{
    console.log(" Invalid Credentials");
}