
const data = [
    {
        name:'Babar Naseem',
        img: 'IMG_20250213_075602_728.jpeg',
        JobTital: `Computer Operator`,
        description: `My Name is Babar Naseem and I am a computer operator`,
    },
    {
        name:'Maria Fatima',
        img: 'Maria Pic - For Class.jpg',
        JobTital: "Student",
        description: `Studying in Grade 5`,
    },
    {
        name:'Muhammad',
        img: 'Muhammad . IMG_20250909_155636_561.jpg',
        JobTital: "Student",
        description: `Studying in Grade 2`,
    },
    {
        name:'Maira Fatima',
        img: 'Maira -  Image 2025-11-12 at 00.03.58_0bbe0bea.jpg',
        JobTital: "Baby",
        description: `I am 4 month old and in growth process to the child`,
    },

];


    var starter = 0; 
    const img = document.querySelector("img");
    const name = document.querySelector("h1");
    const JobTital = document.querySelector("h2");
    const description = document.querySelector("p");


    function dataChanger() {
        img.src = data[starter].img
        name.textContent = data[starter].name
        JobTital.innerText = data[starter].JobTital
        description.innerHTML = data[starter].description
        }

function previousHandler () {
    // console.log ("===> previousHandler")
   
//     if (starter == 0) {
//     starter = 3;
//    } else {
//     starter--;
//    }

   starter == 0 ? starter = data.length - 1: starter--;
   dataChanger()
}
function nextHandler () {
//     console.log ("===> nextHandler")
//     if (starter == 3) {
//     starter = 0;
//    } else {
//     starter++;
//    }

   starter == data.length - 1 ? starter=0 : starter++;

   dataChanger()
}

dataChanger()
