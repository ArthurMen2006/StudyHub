import { PrismaClient } from '../../generated/prisma/client.js'
import { PrismaPg } from '@prisma/adapter-pg'
import dotenv from 'dotenv'

dotenv.config()

const adapter = new PrismaPg({
    connectionString: process.env.DATABASE_URL!,
})
const prisma = new PrismaClient({ adapter })


export async function getAllTask(userId: string) {
    return prisma.task.findMany({
        where: {userId},
    });
}

export async function getTaskById(id: string) {
    return prisma.task.findUnique({
        where: {id}
    })
}

export async function createTask(title: string, userId: string, description: string | null = null) {
    return prisma.task.create({
        data: { title, description, userId},
    });
}
export async function updateTask(taskId:string, title: string, description: string | null = null) {
    return prisma.task.update({
        data: {title,description},
        where: {id: taskId}
    })
}

export async function deleteTask(taskId:string) {
    return prisma.task.delete({
        where: {id: taskId}
    })
}