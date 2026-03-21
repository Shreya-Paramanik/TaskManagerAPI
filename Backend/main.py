from fastapi import FastAPI;
from storage import * ;
from services import *

app = FastAPI()

@app.get(path='/addtask')
def addtask(id: int,task_data:str)-> str:
    data_valid = task_data.strip()
    val = save_data(id,data_valid)

    return val 

@app.get(path='/allTask')
def get_all_task():
    tasks = getAll()
    return tasks

@app.put("/upatetask")
def update(id:int,new_task:str)-> str:
    val = update_data(id,new_task.strip())
    return val

@app.put('/changeStatus')
def update_status(id:int,new_status:str)->str:
    val = updateStatus(id,new_status.strip())
    return val

@app.delete(path='/deleteTask')
def deleteTask(id:int):
    del_task = delete_task(id)
    return del_task



