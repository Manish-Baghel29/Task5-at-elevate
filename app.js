let add = document.querySelector('.addTask');
let inp = document.querySelector('input');
let ul = document.querySelector('ul');
add.addEventListener('click', ()=>{
    let li = document.createElement('li');
    li.innerText=inp.value;
    let delBtn = document.createElement("button");
    delBtn.innerText = "Delete";
    delBtn.classList.add("delete");
    li.append(delBtn);
    inp.value="";
    ul.appendChild(li); 
});

// here we use eventbubbling for deletion of tasks because eventListener doesn't work on new elements.
ul.addEventListener("click", function(event){
    if(event.target.nodeName == 'BUTTON'){
        let lt = event.target.parentElement;
        lt.remove();
    }
});