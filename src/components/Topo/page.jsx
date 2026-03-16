import estilos from "./Topo.module.css";
import Image from "next/image";
import Link from "next/link";

export default function Topo() {
    return (
        <header className={estilos.topo}>
            <nav className={estilos.nav}>
                <div className={estilos.logo}>
                    <Image src="/logo.png" alt="Logo da Sorveteria"  width={100} height={100} />
                </div>
                <div className={estilos.nav_itens}>
                    <Link href="/" className={estilos.link}>Home</Link>
                    <Link href="/Sabores" className={estilos.link}>Sabores</Link>
                    <Link href="/Cardapio" className={estilos.link}>Cardapio</Link>
                    <Link href="/Sobre" className={estilos.link}>Sobre</Link>
                </div>
            </nav>
        </header>
    )
}