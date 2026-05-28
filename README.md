# Isabela Santos - Personal Website

Um website pessoal moderno e responsivo para a profissional Isabela Santos, focado em apresentar experiência, cursos e objetivos na área administrativa, RH e análise de dados.

## 🚀 Tecnologias

- **Next.js 14** - Framework React moderno
- **React 18** - Biblioteca de UI
- **Tailwind CSS** - Estilização utilitária
- **JavaScript** - Linguagem de programação

## 📋 Funcionalidades

✅ Design responsivo (mobile, tablet, desktop)
✅ Seção de apresentação com foto profissional
✅ Cards informativos (Experiência, Cursos, Objetivos)
✅ Seção de contato
✅ Botões interativos (LinkedIn, Currículo)
✅ Otimizado para performance

## 🛠️ Instalação

1. Clone o repositório:
```bash
git clone https://github.com/isabelasantoslp24-bit/personal-website.git
cd personal-website
```

2. Instale as dependências:
```bash
npm install
# ou
yarn install
```

3. Execute o servidor de desenvolvimento:
```bash
npm run dev
# ou
yarn dev
```

4. Abra [http://localhost:3000](http://localhost:3000) no navegador.

## 📦 Build para Produção

```bash
npm run build
npm run start
```

## 🎨 Estrutura do Projeto

```
personal-website/
├── pages/
│   ├── _app.js           # Componente raiz
│   ├── _document.js      # Documento HTML
│   └── index.js          # Página principal
├── styles/
│   └── globals.css       # Estilos globais
├── public/               # Assets estáticos
├── tailwind.config.js    # Configuração Tailwind
├── next.config.js        # Configuração Next.js
├── postcss.config.js     # Configuração PostCSS
└── package.json          # Dependências
```

## 🚀 Deploy

### Vercel (Recomendado)

1. Push seu código para GitHub
2. Acesse [vercel.com](https://vercel.com)
3. Importe este repositório
4. Clique em "Deploy"

### GitHub Pages

Alternativa usando GitHub Actions (requer configuração adicional)

## 📝 Customização

Para personalizar o website, edite os seguintes arquivos:

- **Conteúdo**: `pages/index.js`
- **Cores**: Modifique as classes Tailwind em `pages/index.js` ou `tailwind.config.js`
- **Fontes**: Configure em `tailwind.config.js`

## 📧 Contato

- LinkedIn: linkedin.com/in/isabela
- Email: contato@email.com

## 📄 Licença

Este projeto está sob licença MIT.
