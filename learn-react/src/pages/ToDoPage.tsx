export const ToDoPage = () => {
    const todos = [
    {
        id:1,
        title: "wake up at 4:00",
        completed: true
    },
    {
        id:2,
        title: "learn networking till 6:30",
        completed: true
    },
    {
        id:3,
        title: "go for cycling till 7:30 and get milk on the way back",
        completed: true
    },
    {
        id:4,
        title: "get to work by 8:30",
        completed: false
    }
]
    const todosElement = todos.map(todo => {
        return(
            <div key = {todo.id}>
                <h3>{todo.title}</h3>
                <p>{todo.completed ? "Completed" : "Not completed"}</p>
            </div>  
        )
    })

    return(
        <div>
            <h1>To Do List</h1>
            {todosElement}
        </div>
    )
}