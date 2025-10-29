let count = 0
let countEl = document.getElementById("count-el")
let saveEl = document.getElementById('save-el')
// listen for clicks on the increment button
function increment() {
    count = count + 1
    countEl.textContent = count
    console.log(count)
}


function save(){
    let previous_entries = count + " - "
    saveEl.textContent += " "+previous_entries
    countEl.textContent = 0
    console.log(count)
}
