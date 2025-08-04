let myLeads =  []
const inputBtn = document.querySelector("#input-btn")
const inputEl = document.querySelector('#input-el')
const ulEl = document.getElementById("ul-el")

const leadLocalStorage = JSON.parse( localStorage.getItem("myLeads"))
const deleteBtn = document.getElementById("delete-btn")
const tabBtn = document.getElementById("tab-btn")

deleteBtn.addEventListener("dblclick", function (){
    localStorage.clear()
    myLeads = []
    renderLeads(myLeads)
})


const tabs = [
    {url: "https://www.linkedin.com/in/per-harald-borgen/"}
]

// chrome.tabs.query({ active: true, currentWindow: true }, function(tabs) {
//     // This callback function is run after getting the tabs

//     let activeTab = tabs[0];          // Only one tab should be active in the current window
//     let activeTabId = activeTab.id; 
//     console.log(activeTab)
//      // You can now use this ID for further actions
// });


tabBtn.addEventListener("click", function(){
        myLeads.push(window.location.href)
        console.log(window.location.href)
        renderLeads(myLeads)
    })

if (leadLocalStorage){
    myLeads = leadLocalStorage
    renderLeads(myLeads)
}


inputBtn.addEventListener("click", function(){
    let value = inputEl.value
    myLeads.push(value)
    renderLeads(myLeads)
    localStorage.setItem("myLeads", JSON.stringify(myLeads))
    inputEl.value = ''
})


function renderLeads(leads){
    let li = ""
    for (let i = 0; i < leads.length; i +=1)
    {
        li += 
        `<li> 
            <a href="${leads[i]}" target="_blank" >  
                ${leads[i]} 
            </a> 
        </li>`
    }
    ulEl.innerHTML = li
}