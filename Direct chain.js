function transformArray(arr){
    return arr
       .filter(function(num){
              return num >30;
       }) 
       .map(function(num){
        return "value " + num;
       })
}
let number = [10,20,30,45,60];
let result = transformArray(number);
console.log(result);