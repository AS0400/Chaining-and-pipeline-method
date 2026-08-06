function transformArray(arr){
    let filtered = arr.filter(function(num){
        return num > 30;
    });
    let sorted = filtered.sort(function(a , b){
        return b - a;
    });
    let mapped = sorted.map(function(num){
        return "value " + num;
    });
    return mapped; 
}

let numbers = [10,20,30,45,60];
let result = transformArray(numbers);
console.log(result);