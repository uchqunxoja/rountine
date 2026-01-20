// let select = document.querySelector('.select');
// let text = document.querySelector('.text');

// let arr = [
//     { id: 1, name: "Ulugbek", age: 15, phone: "+998 90 111 11 11" },
//     { id: 2, name: "Obid", age: 16, phone: "+998 91 222 22 22" },   
//     { id: 3, name: "Arlen", age: 16, phone: "+998 93 333 33 33" },  
//     { id: 4, name: "Abdulboriy", age: 15, phone: "+998 94 444 44 44" }, 
//     { id: 5, name: "Abdurahmon", age: 15, phone: "+998 99 555 55 55" }, 
//     { id: 6, name: "Adham", age: 15, phone: "+998 90 666 66 66" },  
//     { id: 7, name: "Zumrad", age: 15, phone: "+998 91 777 77 77" }, 
//     { id: 8, name: "Uchqunxo'ja", age: 15, phone: "+998 88 642 34 31" } 
// ];


// arr.forEach(v => {
//     let option = document.createElement('option');
//     option.value = v.id;
//     option.textContent = v.name;
//     select.appendChild(option);
// });


// select.addEventListener('change', () => {
//     let student = arr.find(v => v.id == select.value);

//     if (student) {
//         text.textContent =
//             `${student.name}, ${student.age} yosh, Tel: ${student.phone}, Toshkent, O‘zbekiston`;
//     } else {
//         text.textContent = "";
//     }
// });














// let timer = null
// let musiqa = new Audio("Ian_Asher_Ian_Asher_Phantogram_Black_Out_Days_Official_Aud.mp3")
// let startBtn = document.getElementById("start")
// let stopBtn = document.getElementById("stop")
// let vaqtInput = document.getElementById("vaqtInput")

// startBtn.onclick = function () {
//   if (timer) return
//   let vaqt = Number(vaqtInput.value)
//   if (!vaqt || vaqt <= 0) return
//   timer = setInterval(() => {
//     console.log("Qoldi:", vaqt)
//     vaqt--
//     if (vaqt < 0) {
//       clearInterval(timer)
//       timer = null
//       setTimeout(() => {
//         musiqa.play()
//         musiqa.onended = () => console.log("Musiqa tugadi")
//         console.log("Vaqt tugadi, musiqa chaldi")
//       }, 1000)
//     }
//   }, 1000)
// }

// stopBtn.onclick = function () {
//   clearInterval(timer)
//   timer = null
//   musiqa.pause()
//   musiqa.currentTime = 0
//   console.log("Timer va musiqa to‘xtatildi")
// }

// let container_cars = document.querySelector('.container_cars')

// let cars = [
//   {
//     id: 1,
//     model: "BMW M5 CS",
//     hp: "600 hp",
//     acceleration: "2.5s (0–100)",
//     motor: "4.4 Twin Turbo",
//     weight: "1800kg",
//     cost: "$150,000",
//     img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpxAcGLYaeTXRkXEA9J7fx0ss_77iOkyfTdg&s"
//   },
//   {
//     id: 2,
//     model: "BMW M4",
//     hp: "520 hp",
//     acceleration: "3.3s (0–100)",
//     motor: "3.0 Twin Turbo",
//     weight: "1700kg",
//     cost: "$120,000",
//     img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpxAcGLYaeTXRkXEA9J7fx0ss_77iOkyfTdg&s"
//   },
//   {
//     id: 3,
//     model: "Toyota Camry",
//     hp: "300 hp",
//     acceleration: "8s (0–100)",
//     motor: "3.5 Atmospheric",
//     weight: "1500kg",
//     cost: "$60,000",
//     img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpxAcGLYaeTXRkXEA9J7fx0ss_77iOkyfTdg&s"
//   },
//   {
//     id: 4,
//     model: "Gentra",
//     hp: "105 hp",
//     acceleration: "14s (0–100)",
//     motor: "1.5 Atmospheric",
//     weight: "1350kg",
//     cost: "$15,000",
//     img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpxAcGLYaeTXRkXEA9J7fx0ss_77iOkyfTdg&s"
//   }
// ]

// const ReadCars = () => {
//   container_cars.innerHTML = ""

//   cars.forEach(car => {
//     let card = document.createElement("div")
//     card.className = "flex gap-6 items-center"

//     card.innerHTML = `
//       <img 
//         src="${car.img}" 
//         class="w-48 h-28 object-cover rounded-lg"
//         alt="${car.model}"
//       />

//       <div class="flex-1">
//         <h2 class="text-xl font-semibold">${car.model}</h2>
//         <p>${car.hp}</p>
//         <p>${car.acceleration}</p>
//         <p>${car.motor}</p>
//         <p>${car.weight}</p>
//         <p class="font-bold mt-1">${car.cost}</p>
//         <button class="mt-3 px-4 py-2 bg-blue-600 text-white rounded-lg">
//           Book now
//         </button>
//       </div>
//     `
//     container_cars.appendChild(card)
//   })
// }

// ReadCars()






function addTask() {
    const taskInput = document.getElementById("taskInput");
    const taskList = document.getElementById("taskList");

    if (taskInput.value.trim() !== "") {
        let li = document.createElement("li");
        li.textContent = taskInput.value;
        
        // Ro'yxat chiroyli chiqishi uchun klass qo'shish tavsiya etiladi
        li.className = "list-none p-2 bg-base-200 rounded-lg";
        
        taskList.append(li);
        
        // Inputni tozalash
        taskInput.value = "";
    }
}