let Truthy = true;
let hello = false;
let a = Truthy;
let value;
if(Truthy|| hello){
    value = 'Truthy'
}
else if(hello){
    value = 'Falsy'
}
console.log(value);
