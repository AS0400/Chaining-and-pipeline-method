function transformArray(arr){
    return arr.reduce((accumulator , currentValue)=>{
        if(currentValue > 30){
            accumulator.push("value " + currentValue);
        }
        return accumulator;
    },[]);
}
let number = [10,20,30,45,60];
let result = transformArray(number);
console.log(result);