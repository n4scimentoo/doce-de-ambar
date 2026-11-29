# 🍰 Doce de Âmbar

![Status](https://img.shields.io/badge/status-em%20desenvolvimento-F59E0B)
![React](https://img.shields.io/badge/React-18+-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-TSX-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white)
![Design](https://img.shields.io/badge/design-Figma-F24E1E?logo=figma&logoColor=white)

Landing page institucional e de apresentação de produtos da **Doce de Âmbar**, loja especializada em doces em geral. O projeto foi desenvolvido sob demanda para a proprietária do estabelecimento, com o objetivo de formalizar a presença digital da marca e facilitar o contato e a compra pelos clientes.

---

## 📑 Sumário

- [Sobre o projeto](#-sobre-o-projeto)
- [Intenção e objetivos](#-intenção-e-objetivos)
- [Escopo da página](#-escopo-da-página)
- [Tecnologias](#-tecnologias)
- [Estrutura do projeto](#-estrutura-do-projeto)
- [Como executar](#-como-executar)
- [Design e identidade visual](#-design-e-identidade-visual)
- [Padrões e convenções](#-padrões-e-convenções)
- [Responsividade e acessibilidade](#-responsividade-e-acessibilidade)
- [Próximos passos](#-próximos-passos)
- [Formalidades](#-formalidades)
- [Autoria e contato](#-autoria-e-contato)

---

## 🧁 Sobre o projeto

A **Doce de Âmbar** é uma confeitaria que produz e vende bolos, trufas e outros doces. Este repositório contém o front-end da landing page criada para a marca: uma página única, objetiva e visualmente agradável, que apresenta o negócio, exibe o catálogo de produtos e explica como funcionam a entrega e as formas de pagamento.

O projeto também serve como **registro formal do trabalho** entregue à cliente: documenta o que foi proposto, o que foi desenvolvido e como o código está organizado, de modo que qualquer pessoa possa dar manutenção ou evoluir a página no futuro.

## 🎯 Intenção e objetivos

**Intenção principal:** Dar à Doce de Âmbar uma vitrine digital profissional, que transmita o cuidado artesanal da marca e reduza o atrito entre o cliente interessado e o pedido. Uma página criada com identidade, fornecendo informações sobre o objetivo principal dos clientes da Doce de Ambar.

**Objetivos específicos:**

- Apresentar a marca e sua proprietária de forma pessoal e acolhedora.
- Exibir o catálogo de produtos com fotos de qualidade.
- Informar com clareza como funcionam o **delivery** e o **pagamento**, evitando dúvidas recorrentes.
- Reforçar a identidade visual da marca (logo, cores e tom de comunicação).
- Encerrar a experiência com um **agradecimento** ao cliente pela compra/visita.
- Entregar uma base de código limpa, tipada e reutilizável, fácil de manter.

## 🧩 Escopo da página

| Seção                    | Descrição                                                              |
| ------------------------ | ---------------------------------------------------------------------- |
| **Cabeçalho / Logo**     | Identidade da marca e navegação entre as seções.                       |
| **Apresentação**         | Mensagem de boas-vindas e destaque visual dos produtos.                |
| **Catálogo**             | Bolos, trufas e demais doces, com foto, nome e descrição de cada item. |
| **Delivery e pagamento** | Como funciona a entrega e quais formas de pagamento são aceitas.       |
| **Sobre a dona**         | Imagem e breve apresentação da proprietária do estabelecimento.        |
| **Agradecimento**        | Mensagem de agradecimento pela compra.                                 |
| **Rodapé**               | Informações de contato e créditos.                                     |

## 🛠️ Tecnologias

- **[React](https://react.dev/)** — construção da interface em componentes.
- **[TypeScript](https://www.typescriptlang.org/)** — componentes escritos em `.tsx`, com tipagem estática.
- **[Tailwind CSS](https://tailwindcss.com/)** — estilização utilitária e responsiva.
- **[Figma](https://www.figma.com/)** — prototipação e definição do layout.
- **Git / GitHub** — versionamento e hospedagem do código.

## 📁 Estrutura do projeto

```text
doce-de-ambar/
├── public/
│   └── images/              # Fotos dos produtos, logo e foto da proprietária
├── src/
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── Hero.tsx
│   │   ├── Catalogo.tsx
│   │   ├── ProdutoCard.tsx
│   │   ├── DeliveryPagamento.tsx
│   │   ├── SobreDona.tsx
│   │   ├── Agradecimento.tsx
│   │   └── Footer.tsx
│   ├── data/
│   │   └── produtos.ts      # Lista tipada de produtos do catálogo
│   ├── types/
│   │   └── index.ts         # Interfaces e tipos compartilhados
│   ├── App.tsx
│   └── main.tsx
├── tailwind.config.js
├── tsconfig.json
├── package.json
└── README.md
```

## 🚀 Como executar

### Pré-requisitos

- [Node.js](https://nodejs.org/) 18 ou superior
- npm (ou yarn/pnpm)
- Git

### Passo a passo

```bash
git clone https://github.com/n4scimentoo/doce-de-ambar.git

cd doce-de-ambar

npm install

npm run dev
```

A aplicação ficará disponível em `http://localhost:5173` (porta padrão do Vite; pode variar conforme a ferramenta de build do projeto).

### Scripts disponíveis

| Comando           | Função                                        |
| ----------------- | --------------------------------------------- |
| `npm run dev`     | Inicia o ambiente de desenvolvimento.         |
| `npm run build`   | Gera a versão otimizada para produção.        |
| `npm run preview` | Pré-visualiza localmente o build de produção. |

## 🎨 Design e identidade visual

- **Protótipo no Figma:** `[adicionar link do arquivo Figma]`
- **Paleta de cores:** inspirada no tom âmbar que dá nome à marca, configurada no `tailwind.config.js` como cores personalizadas do tema.
- **Tipografia:** definida no protótipo e aplicada via Tailwind.
- **Imagens:** fotos reais dos produtos, logo da empresa e foto da proprietária, fornecidas pela cliente.

Para manter a consistência visual, cores, espaçamentos e fontes devem ser alterados **somente** no `tailwind.config.js`, e não diretamente em cada componente.

## 📐 Padrões e convenções

- Componentes funcionais em **TSX**, um componente por arquivo, nomeados em `PascalCase`.
- Props sempre tipadas com `interface` ou `type`; evitar o uso de `any`.
- Dados do catálogo separados da interface (`src/data/produtos.ts`), para facilitar a atualização de itens sem mexer nos componentes.
- Estilização exclusivamente com classes utilitárias do Tailwind.
- Commits seguindo o padrão **Conventional Commits** (`feat:`, `fix:`, `docs:`, `style:`, `refactor:`).

Exemplo de tipagem do catálogo:

```ts
export interface Produto {
  id: number;
  nome: string;
  descricao: string;
  categoria: "bolo" | "trufa" | "doce";
  imagem: string;
}
```

## ♿ Responsividade e acessibilidade

- Layout **mobile-first**, adaptado para tablets e desktops com os breakpoints do Tailwind.
- Texto alternativo (`alt`) em todas as imagens.
- Contraste de cores adequado entre texto e fundo.
- HTML semântico (`header`, `main`, `section`, `footer`) e navegação por teclado.

## 🗺️ Próximos passos

Sugestões de evolução, a serem alinhadas com a cliente:

- [ ] Seção de depoimentos de clientes
- [ ]
- [ ]
- [ ] Otimização de SEO e metadados para compartilhamento em redes sociais
- [ ] Publicação em domínio próprio

## 📜 Formalidades

**Status do projeto:** em desenvolvimento.

**Cliente:** Doce de Âmbar — `Renata Sousa`.

**Propriedade intelectual:**

- O logotipo, as fotografias e demais materiais de marca pertencem à **Doce de Âmbar** e à sua proprietária, sendo utilizados neste projeto mediante autorização.
- O código-fonte foi desenvolvido por **Emanuel Filipe Nascimento da Boa Morte** para uso da cliente. Sua reprodução, redistribuição ou uso em outros projetos depende de autorização prévia do autor.

**Licença:** _Todos os direitos reservados_

**Privacidade (LGPD):** a página, em sua versão atual, não coleta dados pessoais dos visitantes. Caso sejam adicionados formulários, analytics ou integrações de contato, será necessário incluir uma política de privacidade em conformidade com a Lei nº 13.709/2018 (LGPD).

**Garantia:** o software é fornecido no estado em que se encontra, sem garantias adicionais além das acordadas entre as partes.

## 👨‍💻 Autoria e contato

**Desenvolvedor:** Emanuel Filipe Nascimento da Boa Morte
Estudante de Engenharia de Software — Salvador, Bahia

- GitHub: `https://github.com/n4scimentoo`
- LinkedIn: `https://www.linkedin.com/in/filiipe-n4scimento/`
- E-mail: `emanuel.morte@ucsal.edu.br`

---

<p align="center">Feito com carinho para a <strong>Doce de Âmbar</strong> 🍯</p>
