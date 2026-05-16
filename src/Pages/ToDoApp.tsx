import { useState } from "react";
import type { Status, ToDoList } from "./datastructure";



export default function ToDoApp(){

    const [tasks, setTasks] = useState<ToDoList[]>([]);
    const [newWorkName, setWorkName] = useState<string>("");
    const [newStatus, setStatus] = useState<Status>("NotStarted");
    const [newOrder, setOrder] = useState<number>(1);
    const listitems = tasks.map(
        (task, index)=>{
           return (<li key={index}> {task.workName} {task.status} {task.order} 
                {task.status ==="NotStarted" && <button className="inprogress-button" onClick={()=>handleStatusClick(index, "InProgress")}>InProgress</button>}
                {task.status ==="InProgress" && <button className="finished-button" onClick={()=>handleStatusClick(index, "Finished")}>Finished</button>}
                <button className="delete-button" onClick={()=>deleteTask(index)}>Delete</button>
           </li>
           )
        }
    )

    function deleteTask(ind:number):number{
        console.log("Deleting the task:", tasks[ind])
        setTasks(tasks.filter((_,index:number)=>index!=ind))
        console.log("task successfully got deleted!")

        return ind
    }

    function handleStatusChange(e: React.ChangeEvent<HTMLInputElement>):void{
        setStatus(e.target.value as Status);
    }

    function handleStatusClick(index: number, nextStatus:Status):void{
       setTasks((prevtasks)=>
        prevtasks.map(
            (task, i)=>
                { return index===i?{...task,status:nextStatus}:task}
            
        )
       )
    }
    
    const addTask = ()=>{
        if(newWorkName!=="" && newOrder!==0 ){
        setTasks((tasks)=>[...tasks,{workName:newWorkName, status:newStatus, order:newOrder}]);
        console.log("New Task added:",newWorkName, newStatus, newOrder);
        setWorkName("");
        setStatus("NotStarted");
        setOrder(order=>order+1);
        }
    }
    return (
        <div className="container">
            <div>
                {listitems}
            </div>
            <div>
                <input type="text" onChange={(e: React.ChangeEvent<HTMLInputElement>)=>setWorkName(e.target.value)} value={newWorkName} placeholder="Enter Task Name" style={{marginTop:20}}/>
                <h4>is task started ?</h4>
                <div>
                <label>
                    <input type="radio" name="taskStatus" value="InProgress" checked={newStatus === "InProgress"}
                    onChange={handleStatusChange}
                    />
                    In Progress
                </label>

                <label style={{ marginLeft: '10px' }}>
                    <input type="radio" name="taskStatus" value="Finished" checked={newStatus === "Finished"}
                    onChange={handleStatusChange}
                    />
                    Finished
                </label>

                <label style={{ marginLeft: '10px' }}>
                    <input type="radio" name="taskStatus" value="NotStarted" checked={newStatus=== "NotStarted"}
                    onChange={handleStatusChange}
                    />
                    Not Started
                </label>
                </div>
                <input type="number" onChange={(e: React.ChangeEvent<HTMLInputElement>)=>setOrder(Number(e.target.value))} value={newOrder} placeholder="Enter Task Order" />

            </div>
            <button type="submit" onClick={addTask}>Add</button>
        </div>
    )

}