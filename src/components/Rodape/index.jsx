import estilos from "./Rodape.module.css";
import Image from "next/image";

export default function Rodape() {
  return (
    <section>

      <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3655.1769567098454!2d-46.940967024667685!3d-23.633832978750135!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94cfa9ca784b9d7d%3A0x622a234cb8f0f10d!2sR.%20S%C3%A3o%20Serafim%2C%20305%20-%20Jardim%20Sao%20Miguel%2C%20Cotia%20-%20SP%2C%2006719-300!5e0!3m2!1spt-BR!2sbr!4v1773688271995!5m2!1spt-BR!2sbr" className={estilos.mapa}></iframe>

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
    </section>


  )
}