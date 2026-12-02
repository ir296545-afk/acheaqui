
import { useState } from 'react'
import { orgaos } from './dados/orgaos.js'
import './App.css'

const servicos = [
  {
    nome: 'Saúde',
    descricao: 'UBS, hospital, consultas, exames e serviços de saúde.',
    icone: '🏥',
    categoria: 'saude',
  },
  {
    nome: 'Educação',
    descricao: 'Escolas municipais, creches e unidades educacionais.',
    icone: '📚',
    categoria: 'educacao',
  },
  {
    nome: 'Assistência Social',
    descricao: 'CRAS e serviços socioassistenciais.',
    icone: '🤝',
    categoria: 'assistencia',
  },
  {
    nome: 'Cultura',
    descricao: 'Secretaria de Cultura e atendimento ao empreendedor.',
    icone: '🎭',
    categoria: 'cultura',
  },
  {
    nome: 'Agricultura',
    descricao: 'Serviços agrícolas e inspeção municipal.',
    icone: '🌱',
    categoria: 'agricultura',
  },
  {
    nome: 'Pesca',
    descricao: 'Secretaria Municipal de Pesca.',
    icone: '🐟',
    categoria: 'pesca',
  },
  {
    nome: 'Infraestrutura e Obras',
    descricao: 'Secretaria de Infraestrutura e Obras.',
    icone: '🚧',
    categoria: 'infraestrutura',
  },
  {
    nome: 'Esporte',
    descricao: 'Secretaria Municipal de Esporte.',
    icone: '⚽',
    categoria: 'esporte',
  },
  {
    nome: 'Finanças',
    descricao: 'Tesouraria e tributação municipal.',
    icone: '💰',
    categoria: 'financas',
  },
  {
    nome: 'Prefeitura e Administração',
    descricao: 'Gabinete, RH, licitação, compras e ouvidoria.',
    icone: '🏛️',
    categoria: 'prefeitura',
  },
  {
    nome: 'Meio Ambiente',
    descricao: 'Autarquia Municipal do Meio Ambiente.',
    icone: '🌳',
    categoria: 'meio-ambiente',
  },
  {
    nome: 'Trânsito',
    descricao: 'Autarquia Municipal de Trânsito.',
    icone: '🚦',
    categoria: 'transito',
  },
  {
    nome: 'Água e Esgoto',
    descricao: 'Serviço Autônomo de Água e Esgoto — SAAE.',
    icone: '💧',
    categoria: 'saae',
  },
  {
    nome: 'Educação Estadual',
    descricao: 'Escola estadual e informações educacionais.',
    icone: '🎓',
    categoria: 'educacao-estadual',
  },
  {
    nome: 'Justiça Eleitoral',
    descricao: 'Localização do Fórum Eleitoral.',
    icone: '⚖️',
    categoria: 'forum-eleitoral',
  },
  {
    nome: 'Bancos e Empreendedorismo',
    descricao: 'Santander, Crediamigo e SEBRAE.',
    icone: '🏦',
    categoria: 'apoio-empreendedor',
  },
  {
    nome: 'Todos os Serviços',
    descricao: 'Consulte todos os órgãos e unidades cadastrados.',
    icone: '📋',
    categoria: 'todos',
  },
]

const grupos = {
  prefeitura: 'Administração Municipal',
  secretaria: 'Secretarias Municipais',
  'unidade-saude': 'Unidades e Serviços de Saúde',
  'ponto-apoio': 'Pontos de Apoio à Saúde',
  escola: 'Escolas Municipais',
  creche: 'Creches Municipais',
  'unidade-educacional': 'Unidades Educacionais Especializadas',
  'escola-estadual': 'Escolas Estaduais',
  'orgao-estadual': 'Órgãos Estaduais',
  'unidade-assistencia': 'Unidades de Assistência Social',
  autarquia: 'Autarquias',
  conselho: 'Conselhos Municipais',
  'servico-municipal': 'Serviços Municipais',
  'outro-orgao': 'Outros Órgãos',
  'apoio-empreendedor': 'Bancos e Empreendedorismo',
}

function normalizar(texto = '') {
  return texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
}

function textoOrgao(orgao) {
  return normalizar([
    orgao.nome,
    orgao.endereco,
    orgao.id,
    grupos[orgao.categoria] || '',
    ...(orgao.setores || []),
  ].join(' '))
}

function pesquisarOrgaos(consulta) {
  const termos = normalizar(consulta)
    .split(/\s+/)
    .filter(Boolean)

  return orgaos.filter((orgao) =>
    termos.every((termo) =>
      textoOrgao(orgao).includes(termo)
    )
  )
}

function irParaConsulta() {
  requestAnimationFrame(() => {
    const elemento = document.getElementById('consulta-orgaos')

    if (elemento) {
      const reduzirMovimento = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches

      elemento.scrollIntoView({
        behavior: reduzirMovimento ? 'auto' : 'smooth',
        block: 'start',
      })
    }
  })
}

function App() {
  const [pergunta, setPergunta] = useState('')
  const [resposta, setResposta] = useState('')
  const [resultadosAssistente, setResultadosAssistente] = useState([])
  const [historico, setHistorico] = useState([])
  const [carregando, setCarregando] = useState(false)
  const [busca, setBusca] = useState('')
  const [categoriaSelecionada, setCategoriaSelecionada] = useState(null)
  const [orgaoSelecionado, setOrgaoSelecionado] = useState(null)

  function selecionarCategoria(categoria) {
    setCategoriaSelecionada(categoria)
    setOrgaoSelecionado(null)
    setBusca('')
    irParaConsulta()
  }

  function voltarInicio() {
    setCategoriaSelecionada(null)
    setOrgaoSelecionado(null)
    setBusca('')
  }

  function abrirOrgao(orgao) {
    setOrgaoSelecionado(orgao)
    irParaConsulta()
  }

  async function enviarPergunta(evento) {
    evento.preventDefault()
    const mensagem = pergunta.trim()
    setResultadosAssistente([])

    if (!mensagem) {
      setResposta('Digite sua dúvida para continuar.')
      return
    }

    setCarregando(true)
    setResposta('')

    try {
      const respostaApi = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: mensagem, history: historico }),
      })
      const dados = await respostaApi.json()

      if (!respostaApi.ok) {
        throw new Error(dados.error || 'Não foi possível consultar o assistente.')
      }

      setResposta(dados.answer)
      setResultadosAssistente(
        (dados.sources || [])
          .map((fonte) => orgaos.find((orgao) => orgao.id === fonte.id))
          .filter(Boolean)
      )
      setHistorico((anterior) => [
        ...anterior,
        { role: 'user', content: mensagem },
        { role: 'assistant', content: dados.answer },
      ].slice(-10))
      setPergunta('')
    } catch (erro) {
      setResposta(erro.message || 'Ocorreu um erro ao consultar o assistente. Tente novamente.')
    } finally {
      setCarregando(false)
    }
  }

  function filtrarOrgaos() {
    const lista = busca.trim()
      ? pesquisarOrgaos(busca)
      : orgaos

    if (
      !categoriaSelecionada ||
      categoriaSelecionada === 'todos'
    ) {
      return lista
    }

    return lista.filter((orgao) =>
      orgao.id === categoriaSelecionada ||
      orgao.orgaoResponsavel === categoriaSelecionada ||
      orgao.categoria === categoriaSelecionada
    )
  }

  const orgaosFiltrados = filtrarOrgaos()

  const categoriaAtual = servicos.find(
    (servico) =>
      servico.categoria === categoriaSelecionada
  )

  const orgaosAgrupados = orgaosFiltrados.reduce(
    (resultado, orgao) => {
      const grupo =
        grupos[orgao.categoria] || 'Demais Serviços'

      if (!resultado[grupo]) {
        resultado[grupo] = []
      }

      resultado[grupo].push(orgao)

      return resultado
    },
    {}
  )

  const mostrarConsulta = Boolean(
    categoriaSelecionada ||
    busca.trim() ||
    orgaoSelecionado
  )

  return (
    <div className="app">

      <header className="cabecalho">
        <h1>📍 AcheAqui</h1>
        <p>Guia de Serviços Municipais — Banabuiú</p>
      </header>

      <main>

        <section className="apresentacao">
          <h2>Bem-vindo ao AcheAqui!</h2>

          <p>
            Encontre secretarias, unidades de saúde,
            escolas, setores administrativos e serviços
            públicos de Banabuiú de maneira simples,
            rápida e acessível.
          </p>

          <p>
            <strong>{orgaos.length}</strong> registros cadastrados
          </p>
        </section>

        <section className="busca-geral">

          <label htmlFor="busca-servicos">
            <strong>🔎 O que você procura?</strong>
          </label>

          <input
            id="busca-servicos"
            type="search"
            placeholder="Ex.: UBS, escola, Cartão SUS, Rinaré..."
            value={busca}
            onChange={(evento) => {
              setBusca(evento.target.value)
              setCategoriaSelecionada(null)
              setOrgaoSelecionado(null)
            }}
          />

          {busca && (
            <button
              type="button"
              className="botao-voltar"
              onClick={voltarInicio}
            >
              Limpar pesquisa
            </button>
          )}

        </section>

        {!mostrarConsulta && (
          <section className="servicos">

            <h2>Secretarias e serviços disponíveis</h2>

            <div className="lista-servicos">

              {servicos.map((servico) => (
                <button
                  type="button"
                  className="cartao cartao-clicavel"
                  key={servico.categoria}
                  onClick={() =>
                    selecionarCategoria(servico.categoria)
                  }
                >
                  <span
                    className="icone"
                    aria-hidden="true"
                  >
                    {servico.icone}
                  </span>

                  <h3>{servico.nome}</h3>

                  <p>{servico.descricao}</p>

                </button>
              ))}

            </div>

          </section>
        )}

        {mostrarConsulta && (
          <section
            className="consulta-orgaos"
            id="consulta-orgaos"
          >

            <h2>
              {categoriaAtual?.nome || 'Consulta de Serviços'}
            </h2>

            <button
              type="button"
              className="botao-voltar"
              onClick={voltarInicio}
            >
              ← Voltar à página inicial
            </button>

            {!orgaoSelecionado ? (
              <>

                <p>
                  {orgaosFiltrados.length} registro(s) encontrado(s).
                  Selecione uma unidade para consultar.
                </p>

                {orgaosFiltrados.length === 0 ? (
                  <p>
                    Nenhum serviço encontrado.
                    Tente pesquisar por outro nome ou localidade.
                  </p>
                ) : (
                  Object.entries(orgaosAgrupados).map(
                    ([grupo, lista]) => (

                      <div
                        className="grupo-orgaos"
                        key={grupo}
                      >

                        <h3>{grupo}</h3>

                        <div className="lista-orgaos">

                          {lista.map((orgao) => (

                            <button
                              type="button"
                              className="item-orgao"
                              key={orgao.id}
                              onClick={() => abrirOrgao(orgao)}
                            >

                              <strong>{orgao.nome}</strong>

                              <span>
                                📍 {orgao.endereco || 'A confirmar'}
                              </span>

                              <span>Ver informações →</span>

                            </button>

                          ))}

                        </div>

                      </div>

                    )
                  )
                )}

              </>
            ) : (

              <div className="detalhes-orgao">

                <button
                  type="button"
                  className="botao-voltar"
                  onClick={() => {
                    setOrgaoSelecionado(null)

                    if (
                      !categoriaSelecionada &&
                      !busca.trim()
                    ) {
                      setCategoriaSelecionada('todos')
                    }
                  }}
                >
                  ← Voltar à lista de órgãos
                </button>

                <h3>{orgaoSelecionado.nome}</h3>

                <p>
                  <strong>Localização:</strong>{' '}
                  {orgaoSelecionado.endereco || 'A confirmar'}
                </p>

                <p>
                  <strong>Município:</strong> Banabuiú — CE
                </p>

                <p>
                  <strong>CEP:</strong> 63960-000
                </p>

                {orgaoSelecionado.setores?.length > 0 && (
                  <>

                    <h4>Setores e serviços disponíveis</h4>

                    <ul>

                      {orgaoSelecionado.setores.map((setor) => (
                        <li key={setor}>{setor}</li>
                      ))}

                    </ul>

                  </>
                )}

                {orgaoSelecionado.endereco &&
                  !normalizar(orgaoSelecionado.endereco)
                    .includes('confirmar') && (

                    <a
                      className="link-mapa"
                      href={
                        'https://www.google.com/maps/search/?api=1&query=' +
                        encodeURIComponent(
                          `${orgaoSelecionado.nome}, ${orgaoSelecionado.endereco}, Banabuiú, Ceará`
                        )
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      📍 Pesquisar localização no Google Maps
                    </a>

                  )}

                {orgaoSelecionado.observacao && (
                  <p className="aviso-cadastro">

                    <strong>Informação em verificação:</strong>{' '}

                    {orgaoSelecionado.observacao}

                  </p>
                )}

                <p className="aviso-cadastro">
                  Cadastro preliminar. Endereços, contatos,
                  horários e localização no mapa poderão ser
                  confirmados e complementados.
                </p>

              </div>

            )}

          </section>
        )}

        <section className="chatbot">

          <h2>💬 Assistente Virtual AcheAqui</h2>

          <p>
            Consulte informações sobre secretarias,
            unidades, setores e serviços cadastrados.
          </p>

          <form onSubmit={enviarPergunta}>
            <input
              type="text"
              aria-label="Pergunta ao assistente virtual"
              placeholder="Ex.: Onde fica o hospital municipal?"
              value={pergunta}
              maxLength={2000}
              disabled={carregando}
              onChange={(evento) => setPergunta(evento.target.value)}
            />

            <button type="submit" disabled={carregando || !pergunta.trim()}>
              {carregando ? 'Consultando...' : 'Perguntar'}
            </button>
          </form>

          {carregando && (
            <p className="resposta" role="status">
              O assistente está consultando os registros do AcheAqui...
            </p>
          )}

          {historico.length > 0 && (
            <div className="conversa" aria-live="polite" aria-label="Histórico da conversa">
              {historico.map((mensagem, indice) => (
                <div className="resposta" key={indice}>
                  <strong>{mensagem.role === 'user' ? 'Você:' : 'Assistente:'}</strong>{' '}
                  {mensagem.content}
                </div>
              ))}
            </div>
          )}

          {resposta && historico.at(-1)?.content !== resposta && (
            <div className="resposta" role="alert">
              <strong>Assistente:</strong> {resposta}
            </div>
          )}

          {resultadosAssistente.length > 0 && (
            <div className="lista-orgaos">
              <p><strong>Registros consultados no AcheAqui:</strong></p>
              {resultadosAssistente.map((orgao) => (
                <button
                  type="button"
                  className="item-orgao"
                  key={orgao.id}
                  onClick={() => {
                    setBusca('')
                    setCategoriaSelecionada('todos')
                    abrirOrgao(orgao)
                  }}
                >
                  <strong>{orgao.nome}</strong>
                  <span>📍 {orgao.endereco || 'A confirmar'}</span>
                  <span>Ver detalhes →</span>
                </button>
              ))}
            </div>
          )}

          <p className="aviso-cadastro">
            O assistente realiza consultas ao cadastro local
            do AcheAqui.
          </p>

        </section>

      </main>

      <footer>

        <p>
          AcheAqui — Projeto de Extensão ACE 6 |
          Sistemas de Informação
        </p>

        <p>Banabuiú — Ceará</p>

      </footer>

    </div>
  )
}

export default App
