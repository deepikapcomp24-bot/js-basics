document.write("hello world!")
console.log("this  is a statement")
console.warn("warning")
console.error("error")
//let const var
let name1 = "deepika"
console.log(name1)
let salary = 3000
console.log(salary)
console.log(typeof(salary))
salary = 90000
console.log(salary)


let myAge
console.log(myAge)//undefined
myAge = 18
console.log(myAge)
console.log(100+200)
console.log(100-200)
console.log(10%5)
console.log(5**2)//exponent
let a = 10
let b = 20
let c
c = a+b
console.log(`sum of ${a} and ${b} is ${c} `)
c = a++
console.log(c)
let d = ++a
console.log(d)
let x = 5
// x = x+5
x+=5

console.log(x)
let y = 2
// y = y*2
y*=2
console.log(y)
// OR AND NOT
let flag1= true
let flag2= false
 console.log(flag1==flag2)
 console.log(flag1===flag2)
 console.log(flag1 !=flag2)
 console.log(flag1 !=flag2 || (2<3))
 console.log(flag1 !=flag2 && (2<3))
 if (5>3){
    console.log("5 is greater than 3")
 }

 else if (5==3){
    console.log("5 is equal to 3")
 }
else{
    console.log("5 is equal to 3")
}
let time = new Date().getHours()
console.log(time)
if(time<12){
    console.log("good morning")
}
else if (time <= 18){
    console.log("good evening")
}
else{
    console.log("good night")
}
let sum = 0
for(let i=0;i<=10;i++){
    sum+=i
}
console.log(sum)
let product = 1
for(let i=1;i<=10;i++){
    product*=i
}
console.log(product)
let student = {
    name:"hari",
    age:20,
    hobby:"music",
}
console.log(student)
console.log(student.name)
console.log(student.age)
const colors = {
    dark :"black",
    light :"pink",

}
 console.log(colors.light)
//function declaration
 function add(){
    let a = 10
let b = 20
let c
c = a+b
console.log(`sum of ${a} and ${b} is ${c} `)
 }
 add()
 function addNumbers(num1,num2){
    return num1+num2
 }
let result = addNumbers(45,34)
console.log(result)
//arrays
let seasons = ["winter","summer","rainy"]
console.log(seasons)
console.log(seasons[1])
for(let i=0;i<seasons.length;i++){
    console.log(seasons[i])
}





















 
















