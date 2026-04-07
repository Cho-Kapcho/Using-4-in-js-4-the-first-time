//  let a=8
//  let sum=100
//  console.time()
//    for(let i=100;i>=1;i--){
//      sum=sum-1
//    console.log("sum=",sum)
//  }
//  console.timeEnd()
//  let a=8
//  let sum=0
//  console.time()
//    for(let i=1;i<=100;i++){
//      sum=sum+1
//    console.log("sum=",sum)
//  }
//  console.timeEnd()
// let i=7
// i**=90
// console.log(i)

let a=1
let b=1
console.log(a)
console.log(b)
for( let i=1; i<40; i++){
    sum=a+b
    a=b
    b=sum
    console.log(sum)
}