let Truthy = true;
let hello = false;
let  b= Truthy;
let value;
if(Truthy|| hello){
    value = 'Truthy'
}
else if(hello){
    value = 'Falsy'
}
console.log(value);
