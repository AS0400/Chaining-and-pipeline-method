function transformArray(arr){
    let filtered  = arr.filter(function(num){
        return num>30;
    });
        let mapped = filtered.map(function(num){
            return " value " + num;
        });
        return mapped;
}
let numbers = [10,20,30,45,60];
let result  = transformArray(numbers);
console.log(result);