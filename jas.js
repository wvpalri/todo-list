function addTodo(){
    let task=inputText.value
    let data=inputDate.value
    
    if( task !=''){
        todosArray.unshift({
            text: task,
            checked:false,
            date: date
      })
   renderTodo()
   localStorage.setItem('todos', JSON.stringify( todosArray))
}
    inputText.value='';
    inputDate.value='';
}





addBtn.addEventListener('click', addTodo)    

function doneTodo( event){
    let index = event.target.parentNode.id 
    // console.log( index);
    let newTodo = [ ...todosArray]   //spreat оператор 
    let elem = newTodo[ index].checked //fslse 
    newTodo[index].checked =!elem

    localStorage.setItem('todos', JSON.stringify( newTodo))


    let isDone =event.target.parentNode.classList.contains('done')
    if(isDone){
        event.target.parentNode.classList.remove('done')
    }
    else{
        event.target.parentNode.classList.add('done')
    }

}
//галочка




function delTodo ( event){
    let index = event.target.parentNode.id   

    todosArray.splice( index, 1)
    localStorage.setItem('todos', JSON.stringify ( todosArray))
     renderTodo()
    
    

    // event.target.parentNode.remove()
}
//удаление 


// let inputDate = document.querySelector('input[type="date"]');

// inputDate.addEventListener('change', () =>{
//     let selectedDate = inputDate.value
//     console.log(selectedDate);
    
// }
// )  


