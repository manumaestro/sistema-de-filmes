import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();


export const findAll = async () => {
    return await prisma.registro.findMany({
        orderBy: { nome: 'asc' }
    });
}


export const findById = async (id) => {
    return await prisma.registro.findUnique({
        where: { id: Number(id) }
    });
}

export const create = async (data) => {
    return await prisma.registro.create({
        data: {
            teoria: data.teoria,
            filmes: data.filmes,
            autor: data.autor,
            categoria: data.categoria,
            evidencias: data.evidencias,
            status: data.status,
            dataCriacao: data.dataCriacao
        }
    })
}

export const deleteRegistros = async (id) => {
    return await prisma.registro.delete({
        where: { id: Number(id) }
    })
}


export const update = async (id, data) => {
    return await prisma.registro.update({
        where: { id: Number(id) },
        data: {
            ...(data.teoria && { teoria: data.teoria }),
            ...(data.filmes && { filmes: data.filmes }),
            ...(data.autor && { autor: data.autor }),
            ...(data.categoria && { categoria: data.categoria }),
            ...(data.evidencias && { evidencias: data.evidencias }),
            ...(data.popularidade && { popularidade: data.popularidade }),
            ...(data.dataCriacao && { dataCriacao: data.dataCriacao }),
            ...(data.status && { status: Number(data.status) })
        }
    })
}