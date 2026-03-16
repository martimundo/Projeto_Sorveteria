import "./globals.css";
import Topo from "../components/Topo/page";
import Rodape from "../components/Rodape/index";
export const metadata = {
  title: "Sorveteria Artesenal",
  description: "Sorveste Lanches",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body >
        <Topo />
        {children}
        <Rodape />
      </body>
    </html>
  );
}
