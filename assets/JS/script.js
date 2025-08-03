let p = document.querySelectorAll('.timer p')
let endTime = "Jan 1 2024"

function clock() {
let endDate = new Date(endTime)
let currentDate = new Date()

const distance = Math.floor((endDate - currentDate) / 1000);
if (distance < 0) return;
p[0].innerText = Math.floor(distance / 3600 / 24 )
p[1].innerText = Math.floor((distance / 3600) % 24)
p[2].innerText = Math.round((distance / 60 ) % 60) 
p[3].innerText = Math.round(distance  % 60) 
}
clock();

setInterval(
    () => {
        clock()
    }
    ,1000)