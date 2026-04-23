import './App.css'
import logo from './assets/logofestajunina.png'
import bloqueado from './assets/bloqueado.png'
import qrcode from './assets/qrcode.png'
import cancelado from './assets/cancelado.png'

function App() {
  return (
    <>
      <header className="header">
        <div className="logo-area">
          <img src={logo} alt="Logo" className="logo" />
        </div>

        <div className="user">
          👤
        </div>
      </header>

      <h2 className="titulo">Meus Ingressos</h2>

      <div className="container">


        <div className="card aguardando">
          <h2>Ingresso: Aluno</h2>

          <div className="qr blur">
            <img src={bloqueado} alt="QR Code" />
          </div>

          <p>Aguardando pagamento...</p>
          <p>R$: 7,00</p>
        </div>


        <div className="card pago">
          <h2>Ingresso: Comunidade</h2>

          <div className="qr">
            <img src={qrcode} alt="QR Code" />
          </div>

          <p className="ok">QR Code válido</p>
          <p>R$: 14,00</p>
        </div>


        <div className="card cancelado">
          <h2>Ingresso: Colaborador</h2>

           <div className="qr">
              <img src={cancelado} alt="QR Code" />
           </div>


          <p className="erro">QR Code cancelado</p>
          <p>R$: 14,00</p>
        </div>

      </div>
    </>
  )
}

export default App