// function add(num1: number, num2: number): number{
//   return num1 + num2
// }
// const total = add(3, 5)
// console.log(total)

const add = (num1: number , num2: number): number =>{
 const total = num1 * num2; 
 return total
}
const totalAmount = add(3,9);
// console.log(totalAmount)

const frutes = (index: string, value: string)=>{
    if(index == "apple"){
        console.log("i want apple")
    }else if(value === "orenge"){
        console.log("i dont want orenge")
    }else{
        console.log("fokinny vag")
    }
}

 frutes("chili", "orenge")

// object => function => method

const obj = {
    neme: "methu",
    balance: 0,
    addBalance(value: number): number{
       const total = this.balance + value;
       return total
    }
}
const check = obj.addBalance(20000000);
// console.log(check)

const arr:number[] = [2,3,4];
const sqrArray = arr.map((element: number):number=>{
    const totalNumber = element * element;
    return totalNumber;
})
console.log(sqrArray)
