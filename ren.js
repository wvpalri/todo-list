addBtn.addEventListener('click', addTodo)

let todosArray =localStorage.getItem('todos')=== null
?[]
:[...JSON.parse(localStorage.getItem('todos'))]
// console.log( todosArray);

function renderTodo() {
    ul.innerHTML=''
    todosArray.map((todo, id) => {
        let li = document.createElement('li')
        li.classList = 'taskItem'
        li.id=id

        




        let donBtn = document.createElement('img')
        donBtn.src = './img/d.png'
        donBtn.classList = 'btn' //галочка
        donBtn.addEventListener('click', doneTodo)


        let bonBtn = document.createElement('img')
        bonBtn.src = './img/delete.png'
        bonBtn.classList = 'btn' //удаление 
        bonBtn.addEventListener('click', delTodo)

        li.append(todo.text)
        li.append(donBtn)
        li.append(bonBtn)
        ul.append(li) //слова выходят на синий фон
    }
    )
}
renderTodo()

