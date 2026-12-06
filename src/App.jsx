import { useState, useEffect } from 'react'
import './App.css'

function App() {

  const [pratos, setPratos] = useState([])
  const [nome, setNome] = useState('')
  const [descricao, setDescricao] = useState('')
  const [categoria, setCategoria] = useState('')
  const [preco, setPreco] = useState('')
  const [editando, setEditando] = useState(null)
  const [nomeEdit, setNomeEdit] = useState('')
  const [descricaoEdit, setDescricaoEdit] = useState('')
  const [categoriaEdit, setCategoriaEdit] = useState('')
  const [precoEdit, setPrecoEdit] = useState('')

  function buscarPratos() {
    fetch('http://localhost:3000/pratos')
      .then(res => res.json())
      .then(dados => setPratos(dados))
  }

  function adicionarPrato() {
    const novoPrato = {
      nome,
      descricao,
      categoria,
      preco
    }

    fetch('http://localhost:3000/pratos', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(novoPrato)
    })
      .then(res => res.json())
      .then(dados => {
        buscarPratos()
        setNome('')
        setDescricao('')
        setCategoria('')
        setPreco('')
      })
  }

  function deletarPrato(id) {
    fetch(`http://localhost:3000/pratos/${id}`, {
      method: 'DELETE'
    })
      .then(res => res.json())
      .then(dados => {
        buscarPratos()
      })
  }

  function editarPrato(id) {
    fetch(`http://localhost:3000/pratos/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nome: nomeEdit, descricao: descricaoEdit, categoria: categoriaEdit, preco: precoEdit })
    }).then(() => { setEditando(null); buscarPratos() })
  }

  useEffect(() => { buscarPratos() }, [])

  return (
    <div>
      <h1>Gerenciador de Pratos</h1>
      <form onSubmit={(e) => { e.preventDefault(); adicionarPrato() }}>
        <input type="text" placeholder="Nome" value={nome} onChange={(e) => setNome(e.target.value)} />
        <input type="text" placeholder="Descrição" value={descricao} onChange={(e) => setDescricao(e.target.value)} />
        <input type="text" placeholder="Categoria" value={categoria} onChange={(e) => setCategoria(e.target.value)} />
        <input type="number" placeholder="Preço" value={preco} onChange={(e) => setPreco(e.target.value)} />
        <button type="submit">Adicionar Prato</button>
      </form>

      <ul>
        {pratos.map(prato => (
          <li key={prato.id}>
            {editando === prato.id ? (
              <div>
                <input className="input-edit" type="text" value={nomeEdit} onChange={(e) => setNomeEdit(e.target.value)} />
                <input className="input-edit" type="text" value={descricaoEdit} onChange={(e) => setDescricaoEdit(e.target.value)} />
                <input className="input-edit" type="text" value={categoriaEdit} onChange={(e) => setCategoriaEdit(e.target.value)} />
                <input className="input-edit" type="number" value={precoEdit} onChange={(e) => setPrecoEdit(e.target.value)} />
                <button className="btn-salvar" onClick={() => editarPrato(prato.id)}>Salvar</button>
                <button className="btn-cancelar" onClick={() => setEditando(null)}>Cancelar</button>
              </div>
            ) : (
              <div>
                <h2>{prato.nome}</h2>
                <p>{prato.descricao}</p>
                <p>{prato.categoria}</p>
                <p>{prato.preco}</p>
                <button className="btn-editar" onClick={() => { setEditando(prato.id); setNomeEdit(prato.nome); setDescricaoEdit(prato.descricao); setCategoriaEdit(prato.categoria); setPrecoEdit(prato.preco) }}>Editar</button>
                <button className="btn-deletar" onClick={() => deletarPrato(prato.id)}>Deletar</button>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App