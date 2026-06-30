// src/components/BuscaCep.jsx
import { forwardRef, useImperativeHandle, useState } from 'react'
import { Form } from 'react-bootstrap'

// Usamos forwardRef + useImperativeHandle para que a página Busca.jsx
// consiga chamar a função buscarEndereco() através do buscaCepRef
const BuscaCep = forwardRef(function BuscaCep({ onEnderecoEncontrado }, ref) {
  const [cep, setCep] = useState('')
  const [erro, setErro] = useState('')

  // Expõe a função buscarEndereco para o componente pai (Busca.jsx)
  useImperativeHandle(ref, () => ({
    buscarEndereco
  }))

  async function buscarEndereco() {
    setErro('')

    // Remove caracteres não numéricos do CEP digitado
    const cepLimpo = cep.replace(/\D/g, '')

    if (cepLimpo.length !== 8) {
      setErro('Informe um CEP válido com 8 dígitos.')
      return
    }

    try {
      // Consulta a API pública ViaCEP
      const response = await fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`)
      const data = await response.json()

      if (data.erro) {
        setErro('CEP não encontrado.')
        return
      }

      // Envia o endereço encontrado para o componente pai
      onEnderecoEncontrado(data)
    } catch (error) {
      setErro('Erro ao buscar o CEP. Tente novamente.')
    }
  }

  return (
    <Form.Group className="mb-3">
      <Form.Label>Digite o CEP</Form.Label>
      <Form.Control
        type="text"
        placeholder="Ex: 01001-000"
        value={cep}
        onChange={(e) => setCep(e.target.value)}
      />
      {erro && <Form.Text className="text-danger">{erro}</Form.Text>}
    </Form.Group>
  )
})

export default BuscaCep
