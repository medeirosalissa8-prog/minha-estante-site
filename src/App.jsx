
import './App.css'

function App() {
  const linkApp = "https://minha-estante-orcin.vercel.app/"

  return (
    <main>
      <header className="topo">
        <a className="marca" href="#">
          <span className="marca-icone">📚</span>
          Minha Estante
        </a>

        <nav>
          <a href="#recursos">Recursos</a>
          <a href="#sobre">Sobre</a>
          <a
            className="botao-nav"
            href={linkApp}
            target="_blank"
            rel="noreferrer"
          >
            Instalar aplicativo
          </a>
        </nav>
      </header>

      <section className="inicio">
        <div className="inicio-texto">
          <span className="etiqueta">SUA VIDA ACADÊMICA MAIS ORGANIZADA</span>

          <h1>
            Sua biblioteca.
            <br />
            Seus estudos.
            <br />
            <span>Sua evolução.</span>
          </h1>

          <p>
            Organize seus livros, materiais da faculdade e tarefas
            em um só lugar. Estude com mais praticidade usando a
            Minha Estante.
          </p>

          <div className="acoes">
            <a
              className="botao-principal"
              href={linkApp}
              target="_blank"
              rel="noreferrer"
            >
              📲 Instalar Minha Estante
            </a>

            <a className="botao-secundario" href="#recursos">
              Conhecer recursos
            </a>
          </div>

          <p>
            <small>
              Para instalar: abra o aplicativo no Chrome e escolha
              "Instalar aplicativo" no menu.
            </small>
          </p>
        </div>

        <div className="livros">
          <div className="livro livro-1">📖</div>
          <div className="livro livro-2">📚</div>
          <div className="livro livro-3">✏️</div>
          <div className="cartao-livros">
            <span>✦</span>
            <strong>Seu espaço de estudos</strong>
            <small>Organização que acompanha você.</small>
          </div>
        </div>
      </section>

      <section className="recursos" id="recursos">
        <div className="secao-titulo">
          <span className="etiqueta">TUDO EM UM SÓ LUGAR</span>
          <h2>Mais organização para sua jornada.</h2>
          <p>Ferramentas para acompanhar sua vida acadêmica.</p>
        </div>

        <div className="grade-recursos">
          <article className="recurso">
            <span>📚</span>
            <h3>Sua biblioteca digital</h3>
            <p>Reúna livros e materiais das suas disciplinas.</p>
          </article>

          <article className="recurso">
            <span>📖</span>
            <h3>Leitura integrada</h3>
            <p>Acesse seus arquivos PDF e EPUB no aplicativo.</p>
          </article>

          <article className="recurso">
            <span>📅</span>
            <h3>Agenda de estudos</h3>
            <p>Organize provas, trabalhos e atividades.</p>
          </article>

          <article className="recurso">
            <span>🎯</span>
            <h3>Acompanhe seu progresso</h3>
            <p>Visualize suas tarefas e seu avanço nos estudos.</p>
          </article>
        </div>
      </section>

      <section className="sobre" id="sobre">
        <span className="etiqueta">CONHEÇA A MINHA ESTANTE</span>
        <h2>Seu conhecimento merece um lugar especial.</h2>
        <p>
          A Minha Estante foi criada para ajudar estudantes a
          organizar sua biblioteca acadêmica e tornar a rotina
          de estudos mais simples.
        </p>
        <a
          className="botao-principal"
          href={linkApp}
          target="_blank"
          rel="noreferrer"
        >
          Começar a organizar →
        </a>
      </section>

      <footer>
        <strong>📚 Minha Estante</strong>
        <p>Seu espaço de leitura, organização e aprendizado.</p>
        <small>© 2026 Minha Estante. Todos os direitos reservados.</small>

      <section className="instalacao" id="instalar">
        <span className="etiqueta">COMECE AGORA</span>
        <h2>Como instalar a Minha Estante?</h2>
        <p>Escolha seu dispositivo e siga as instruções.</p>

        <div className="grade-recursos">
          <article className="recurso">
            <span>📱</span>
            <h3>Android</h3>
            <p>
              1. Abra o Google Chrome no celular.
              <br /><br />
              2. Acesse o aplicativo Minha Estante.
              <br /><br />
              3. Toque nos três pontinhos do Chrome.
              <br /><br />
              4. Escolha "Instalar aplicativo".
              <br /><br />
              5. Confirme a instalação.
            </p>
            <a
              className="botao-principal"
              href="https://minha-estante-orcin.vercel.app/"
              target="_blank"
              rel="noreferrer"
            >
              Abrir aplicativo →
            </a>
          </article>

          <article className="recurso">
            <span>💻</span>
            <h3>Computador</h3>
            <p>
              1. Abra o Google Chrome ou Microsoft Edge.
              <br /><br />
              2. Acesse o aplicativo Minha Estante.
              <br /><br />
              3. Procure o ícone de instalação na barra de endereço.
              <br /><br />
              4. Clique em "Instalar".
              <br /><br />
              5. Aguarde a instalação.
            </p>
            <a
              className="botao-principal"
              href="https://minha-estante-orcin.vercel.app/"
              target="_blank"
              rel="noreferrer"
            >
              Abrir aplicativo →
            </a>
          </article>
        </div>
      </section>
      </footer>
    </main>
  )
}

export default App
