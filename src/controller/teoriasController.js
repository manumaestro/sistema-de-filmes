import * as teoriasModel from './../model/teoriasModel.js'

export const listarTodos = async (req, res) => { try { const filmes = await teoriasModel.findAll();

    if (!filmes || filmes.length === 0) {
        res.status(404).json({
            total: filmes.length,
            mensagem: 'Não há filmes na lista',
            filmes
        })
    }

    res.status(200).json({
        total: filmes.length,
        mensagem: 'Lista de filmes',
        filme
    })

} catch (error) {
    res.status(500).json({
        erro: 'Erro interno de servidor',
        detalhes: error.message,
        status: 500
    })
}
}

export const listarUm = async (req, res) => { try { const id = req.params.id; const filme = await filmesModel.findById(id);

    if (!filme) {
        return res.status(404).json({
            erro: 'Filme não encontrado!',
            mensagem: 'Verifique se o id do filme existe',
            id: id
        })
    }

    res.status(200).json({
        mensagem: 'filmes encontrado',
        filme
    })

} catch (error) {
    res.status(500).json({
        erro: 'Erro ao buscar filmes por id',
        detalhes: error.message
    })
}
}

export const criar = async (req, res) => { try { const { id, teoria, filme, autor, categoria, evidencias, popularidade, status, dataCriacao } = req.body

    const dado = req.body

    const camposObrigatorios = ['id', 'teoria', 'filme', 'autor', 'categoria', 'evidencias', 'popularidade', 'status', 'dataCriacao'];

    const faltando = camposObrigatorios.filter(campo => !dado[campo]);

    if (faltando.length > 0) {
        return res.status(400).json({
            erro: `Os seguintes campos são obrigatórios: ${faltando.join(', ')}.`
        });
    }

    const categoriasValidas = ['plot twist', 'personagem secreto', 'universo conectado'];
    if (!categoriasValidas.includes(casa)) {
        return res.status(400).json({
            erro: 'categoria inválida!',
            categoriasValidas
        })
    }

    const novofilmes = await filmesModel.create(dado);

    res.status(201).json({
        mensagem: 'filmes criado com sucesso!',
        filmes: novofilmes
    })


} catch (error) {
    res.status(500).json({
        erro: 'Erro ao criar filmes',
        detalhes: error.message
    })
}
}

export const apagar = async (req, res) => { try { const id = parseInt(req.params.id);

    const registrosExiste = await filmesModel.findById(id);

    if (!registrosExiste) {
        return res.status(404).json({
            erro: 'Registro não encontrado com esse id',
            id: id
        })
    }

    await filmesModel.deletefilmes(id)

    res.status(200).json({
        mensagem: 'filmes removido com sucesso',
        filmesRemovido: registrosExiste
    })

} catch (error) {
    res.status(500).json({
        erro: 'Erro ao apagar filmes!',
        detalhes: error.message
    })
}
}

export const atualizar = async (req, res) => { try { const id = parseInt(req.params.id); const dados = req.body;

    const registrosExiste = await filmesModel.findById(id);

    if (!registrosExiste) {
        return res.status(404).json({
            erro: 'Registros não encontrado com esse id',
            id: id
        })
    }

    if (dados.dado) {
        const categoriasValidas = ['plot twist', 'personagem secreto', 'universo conectado'];
        if (!categoriasValidas.includes(dados.dado)) {
            return res.status(400).json({
                erro: 'categoria inválida!',
                categoriasValidas
            })
        }
    }

    const filmesAtualizado = await filmesModel.update(id, dados);

    res.status(200).json({
        mensagem: 'filmes atualizado com sucesso',
        filmes: filmesAtualizado
    })

} catch (error) {
    res.status(500).json({
        erro: 'Erro ao atualizar filmes',
        detalhes: error.message
    })
}
}