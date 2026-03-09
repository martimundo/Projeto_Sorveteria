import estilos from "./Rodape.module.css";
import Image from "next/image";

export default function Rodape() {
  return (
    <footer className={estilos.rodape}>
      <div className={estilos.content_footer}>
        <div className={estilos.logo}>
          <Image src="/logo.png" alt="Logo da Sorveteria Delícia" width={100} height={100} />
        </div>
        <div className={estilos.info}>
          <h3>Endereço</h3>
          <p>Rua Exemplo - 80 - JD. São Miguel - Cotia SP</p>
        </div>
        <div className={estilos.info}>
          <h3>Contato</h3>
          <p text="email">contato@gmail.com</p>
          <p>(11) 1234-5678</p>
        </div>
        <div className={estilos.info}>
          <h3>Horários</h3>
          <p>Segunda a Sexta: 10h - 22h</p>
        </div>
      </div>
      <div className={estilos.direitos}>
        <p>© 2024 Sorveteria Delícia. Todos os direitos reservados.</p>
      </div>
    </footer>

  )
}