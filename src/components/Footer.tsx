import { loja } from "../data/config";

export default function Footer() {
  return (
    <footer className="mx-auto flex max-w-360 flex-wrap justify-between gap-4 px-5 py-8 text-sm text-chocolate md:px-16">
      <span>
        {loja.nome} · {loja.endereco}
      </span>
      <a
        href={`https://instagram.com/${loja.instagram.replace("@", "")}`}
        target="_blank"
        rel="noopener noreferrer"
        className="hover:underline"
      >
        {loja.instagram}
      </a>
    </footer>
  );
}
