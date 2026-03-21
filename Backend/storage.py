from fastapi import HTTPException
import json
import os

FILE_NAME = "Task.json"


def load_data():
    try:
        with open(FILE_NAME,"r") as f:
            return json.load(f)
    except FileNotFoundError:
        return {}    
    
def save_data(id:int, task_data : str):
    
        data = load_data()

        data[str(id)] = {
            "task" : task_data,
            "status" : "Pending"
        }
       
        with open(FILE_NAME,"w") as f:
            json.dump(data,f,indent=4)

        return "Succesfully Added"
   
    

def update_data(id:int,new_task:str):

    data = load_data()

    data[str(id)]["task"] = new_task

    try:
        with open(FILE_NAME,"w") as f:
            json.dump(data,f,indent=4)          

        return "Successfully Updated"
    except:
        raise HTTPException(404,"Task not found")


def updateStatus(id:int,new_status:str):
    
      
        data = load_data()

        data[str(id)]["status"] = new_status
        try:

            with open(FILE_NAME,"w") as file:
                json.dump(data,file,indent=4)
            return "Successfully Updated"
        except:
            raise HTTPException(404,"No such task")


def delete_task(id:int):
     data = load_data()

     try:
          del data[str(id)]
          
          with open(FILE_NAME,"w") as f:
               json.dump(data,f,indent=4)
          return "Successfully Deleted"
     except:
          raise(409,"Can't delete")
           

            



    

