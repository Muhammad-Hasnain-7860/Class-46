// array 
// mutiple value ak variable ka andar save karna ha to array istamal karta ha 
// array ka ansar index hota ha ka us sari value ma kisi ak value ko lana ha to index ka istamal kara ga 
// array ka andar index 0 sa start hota ha yani : (array ma first value ka index (0) ho ga is tarah sara har ak value ka index ho ga) is ko ham har value ka ak address ya unique number kah sakta ha 

// array ak data structure hota ha jo multiple value ak variable ka andar save kar dana ha 
// agar koi array khali ha [] wo null khalya ga yani emty array or ya allow ha agar array ma value ka bich ma ,, da dia to first to value ko assign ka lia ho ga second string consider ha ga 

// agar asa ham index mang raha ha jo array ma itni value he nhi ha to yaha par undefiend ho ga 

let arr = ["Hasnain" , "Hamza" , "Bilal"];

console.log(arr[1]);

// methods in array 

// push : add karta ha last ma 

let student = ["Hasnain" , "Hamza" , "Bilal"];
student.push("Hassan");


// pop : last sa value hata data ha 

student.pop();

// unshift : start ma value da da ga 

student.unshift("Muhammad");

// shift : start sa value hata da ga 

student.shift();

student[2] = "Muhammad Bilal"; // reassign kisi bhi index ko 

document.write(student);
