In the first method we have to use the separate variables approach.
In this method we will first filter the numbers and then map the filtered numbers into strings.
firstly we have to create a function called transformArray and initialize the array.
then we will create a variable called filtered and use the filter method to store only the numbers greater than 30.
after that we will create another variable called mapped and use the map method
to convert every filtered number into a string like value:45.
finally we will return the mapped array.
the time complexity is o(n).

In the second method we have to use the direct chaining approach.
this is the built in feature of JavaScript where we directly connect multiple array methods together.
firstly we have to create a function called transformArray and initialize the array.
then we will use the filter method to get all the numbers greater than 30 and directly connect it with the map method.
the map method will convert every filtered number into a string like value:45.
finally we will return the transformed array.
the time complexity is o(n).

In the third method we have to use the reduce method.
this is the built in method of JavaScript which performs the work of both filter and map in a single loop.
firstly we have to create a function called transformArray and initialize the array.
then we will use the reduce method with an empty array as the accumulator.
during each iteration we will check if the current number is greater than 30.
if the condition is true then we will convert the number into a string like value:45
and store it inside the accumulator by using the push method.
finally we will return the accumulator.
the time complexity is o(n).

In the challenge part we have to add the sort method before the map method.
firstly we will filter the numbers greater than 30.
after filtering we will use the sort method with return b-a to sort the filtered numbers in descending order.
then we will use the map method to convert every sorted number into a string like value:60.
finally we will return the transformed array.
the time complexity is o(nlogn) because of the sorting operation.
