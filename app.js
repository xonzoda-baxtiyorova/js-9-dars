// //NonPrimitive -Object Function array

// const students = [ 'Sherzod', ' Alisher', 'Rozmatboy', 'Shahnoza', 'Xonzoda', 'Aziza']
// //index bilan ishlash
// console.log(students[3]); //index orqali ulanish
// students[0] = 'Aziza' //index orqali qiymatni o'zgartirish
// console.log(students[0]);

// //length - uzunlik
// console.log(students.length);

// //arrayning oxirgi elementiga ulanish
// console.log(students[students.length - 1]);  //dinamic

// //sort
// console.log(students.sort());  //tartiblaydi

//for loop -takrorlash operatori

const numbers = [1,2,3,4,5,6,7,8,9,10]

//for of
for(key of numbers) {
    //shart operatorlari
    if(key % 2 == 1) {
        console.log(key, 'toq son');
        
    }else{
        console.log(key, 'juft son');
        
    }
    
}

