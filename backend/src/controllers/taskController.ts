import { Request, Response } from "express";
import {getAllTask, getTaskById, createTask, updateTask, deleteTask } from '../services/taskService'

export const getAllTaskController = async(req:Request, res: Response)=>{
    const user  = req.user as {id: string}
    const tasks = await getAllTask(user.id)
    res.status(200).json(tasks)
}

export const getTaskByIdController = async(req:Request, res: Response)=>{
    const { id } = req.params
    const user = req.user as {id: string}

    const task = await getTaskById(id as string)
    if(!task){
        return res.status(404).json({error:"tarefa nao encontrada"})
    }

    if(task.userId !== user.id){
        return res.status(403).json({error:"sem permissao"})
    }
    res.status(200).json(task)
}

export const createTaskController = async(req:Request, res:Response)=>{
    const {title, description} = req.body;
    const user = req.user as {id:string}
    const task= await createTask (title,user.id, description);
    res.status(201).json(task);
}

export const updateTaskController = async(req:Request, res:Response) =>{
    const { id } = req.params
    const {title,description} = req.body
    const user = req.user as {id: string}
    const task = await getTaskById(id as string)
    
    if(!task){
        return res.status(404).json({error:"tarefa nao encontrada"})
    }
    if(task.userId !== user.id){
        return res.status(403).json({error:"sem permissao"})
    }

    const update = await updateTask(id as string, title,description)
    res.status(200).json(update)
}

export const deleteTaskController = async(req:Request, res:Response) =>{
    const { id } = req.params
    const user = req.user as {id: string}

    const task = await getTaskById(id as string)

    if(!task){
        return res.status(404).json({error:"tarefa nao encontrada"})
    }

    if(task.userId !== user.id){
        return res.status(403).json({error:"sem permissao"})
    }

    await deleteTask(id as string)
    res.status(204).send()
}