// Examen JavaScript Amaliy savollar 

// // 1-savol Arifmetik operatorla

// //  5 sonini 2 ga bo'ling va qoldig`ini alertga chiqaring!

// // // javob:Pasdan yozib keting kodini
// let son = 5;
// let qoldiq = son % 2; 
// alert(qoldiq);



// // 2-savol  Math metodlari

// // 1 dan 10 gacha bo'lgan random son yasang va alertga chiqaring

// // Javob:Pasdan yozib keting kodini
// let Son = Math.floor(Math.random() * 10) + 1;
// alert(Son);




// // 3-savol Math metodlari

// // 12.510 sonini butun songa aylantiring! 

// javob: 12 chiqishi kerak!
// let son = 12.510;


// alert(Math.round(son));  


// alert(Math.floor(son));  


// alert(Math.ceil(son));  






// 4-savol function

// "MARS IT SCHOOL" sozini nechta harfdan iboratligini funksiya orqali topib va alertga chiqaring!.


// function sozUzunligi(soz) {
 
//   return soz.length;
// }

// let matn = "MARS IT SCHOOL";
// let uzunlik = sozUzunligi(matn);

// alert("Matn uzunligi: " + uzunlik + " ta belgi");





// 5-savol for loop

// "MARS IT SCHOOL" sozini javascript funksiyasi orqali 10 marta console.log ga chiqaring!

// Javob:Kodini yozib bering
// function chiqarish(soz) {
//   for (let i = 1; i <= 10; i++) {
//     console.log(soz);
//   }
// }

// chiqarish("MARS IT SCHOOL");



// 6-savol Array methods

// let harflar = ["a" , "b" , "d" , "e" , "f" , "g" , "h" , "i" , "j" , "k" , "l" , "m" , "n" , "o" , "p" , "q" , "r" , "s" , "t",  "u" , "v" , "x" , "y" , "z" ]

// Shu arraydan foydalangan holda console.log ga o'zingizni ismigizni chiqaring

// // Javob:Kodini yozib bering
// let harflar = ["a" , "b" , "d" , "e" , "f" , "g" , "h" , "i" , "j" , "k" , "l" , "m" , "n" , "o" , "p" , "q" , "r" , "s" , "t",  "u" , "v" , "x" , "y" , "z" ];


// let ism = harflar[0] + harflar[23] + harflar[7] + harflar[23] + harflar[1] + harflar[3] + harflar[9];

// console.log("Mening ismim: " + ism.toUpperCase());




// 7-savol if else

// Promtdan yosh kiriting agar yoshi 18 yoshdan katta bo'lsa console da Siz balag'ot yoshiga yetgansiz , aks holda  siz balog'at yoshiga yetmagansiz  // agar yoshi 18 yoshga teng bolsa  balog'at yoshi muborak deb console da chiqarish kerak

// // Javob:Kodini yozib bering
// let yosh = prompt("Yoshingizni kiriting:");

// yosh = Number(yosh); 

// if (yosh > 16) {
//   console.log("Siz balog'at yoshiga yetgansiz");
// } else if (yosh < 16) {
//   console.log("Siz balog'at yoshiga yetmagansiz");
// } else {
//   console.log("Balog'at yoshi muborak!");
// }





// 8-savol String metodlari vs Array metodlari

// Promtdan ismigizni kiriting va console.log da ismigizni teskarisini chiqaring

// // Javob:Kodini yozib bering
// let ism = prompt("Ismingizni kiriting:");

// let teskariIsm = ism.split("").reverse().join("");

// console.log("Ismingiz teskari: " + teskariIsm);


// 9-savol DOM

// Promtdan ismigizni kiriting va yoshingizni kiriting va uni style berilgan holda DOM ga chiqaring


// Javob:Kodini yozib bering


// let ism = prompt("Ismingizni kiriting:");
// let familya = prompt("Familiyangizni kiriting:");
// let yosh = prompt("Yoshingizni kiriting:");
// let tanlov = prompt("Ism qanday chiqarilsin?\n1 - Katta harflarda\n2 - Kichik harflarda");


// if (tanlov == "1") {
//   ism = ism.toUpperCase();
//   familya = familya.toUpperCase();
// } else if (tanlov == "2") {
//   ism = ism.toLowerCase();
//   familya = familya.toLowerCase();
// }


// let box = document.createElement("div");
// box.style.backgroundColor = "black";
// box.style.color = "white";
// box.style.padding = "20px";
// box.style.width = "400px";
// box.style.borderRadius = "30px";
// box.style.fontSize = "20px";
// box.style.fontFamily = "Arial";
// box.style.fontWeight = "bold";
// document.body.appendChild(box);


// let p1 = document.createElement("p");
// p1.innerHTML = "1. Ism: " + ism;

// let p2 = document.createElement("p");
// p2.innerHTML = "2. Familya: " + familya;

// let p3 = document.createElement("p");
// p3.innerHTML = "3. Yosh: " + yosh;

// box.appendChild(p1);
// box.appendChild(p2);
// box.appendChild(p3);








// 10-savol Array metodlari

// let sonlar = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// shu arraydagi juft sonlarni console ga chiqaring

// Javob :Kodini yozib bering
// let sonlar = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// for (let i = 0; i < sonlar.length; i++) {
//   if (sonlar[i] % 2 === 0) {
//     console.log(sonlar[i]);
//   }
// }
