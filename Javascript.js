function takeTask(){
    let input = document.querySelector("#task-input")
    let task = input.value
     var list = document.createElement("li")

    list.innerHTML=task
    var delButton = document.createElement("button")
    delButton.innerHTML="Delete"
    delButton.addEventListener('click',()=>{
        list.classList.add('listNonebtn')
        delButton.classList.add('listNonebtn')
    })
 
    
    let ul = document.querySelector(".list-sec")
    ul.append(list)
    ul.append(delButton)
    input.value=""

}


