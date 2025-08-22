 const form = document.querySelector('form')
 const h1 = document.querySelector('h1')
 const p = document.querySelector('p')
 const input = document.querySelector('input')
const holiday = document.querySelector('#holiday')
const holidaycard = document.querySelector('.holiday-card')
const select = document.querySelector('select')

const SearchHoliday = async (e)=>{
    e.preventDefault()
    
    const year = input.value.split("-")[0]
    const month = input.value.split("-")[1]
    const day = input.value.split("-")[2]

    const response = await fetch(`https://holidays.abstractapi.com/v1/?api_key=eba0b5f2c438469599a5614ef1aed4e2&country=${select.value}&year=${year}&month=${month}&day=${day}`)
    const data = await response.json()
    holidaycard.className = "holiday-card"
   if (data.length === 0) {
     holiday.innerText = "No Holiday"
     p.innerText = "On This Day"
   } else {
     holiday.innerText = data[0].name;
    p.innerText = data[0].date;
   }
    
    form.reset()
}



form.addEventListener("submit",SearchHoliday)