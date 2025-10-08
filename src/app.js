import express from 'express'
import url from 'url'
import path from 'path'

const app = express()

const caminhoAtual = url.fileURLToPath(import.meta.url)
const diretorioPublico = path.join(caminhoAtual, '../..', 'public')

app.use(express.static(diretorioPublico))

export default app
