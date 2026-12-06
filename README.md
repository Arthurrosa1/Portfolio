<div align="center"> 
<p><h1>👋 Olá, eu sou o Arthur!</h1></p>
</div>
<div align="center">
💻 Desenvolvedor Full-stack
</div>
<div align="center">
🛠️ Principais linguagens e tecnologias:  HTML, CSS, JavaScript, TypeScript, React, Bootstrap, PHP, Laravel, Python, PostgreSQL e Docker
</div>
<div align="center">
🚀 Apaixonado por tecnologia, aprendizado contínuo e criação de soluções digitais.
</div>
<div align="center">
📍 Florianópolis - SC
</div>

<div align="center">
🌎 Acesse o meu Portfolio Atualizado: https://arthurrosa1.github.io/Portfolio
</div>

---

## 📂 Sobre este portfólio

Site de página única feito com **HTML, CSS e JavaScript puro**, com fundo branco e detalhes em verde claro.

**Seções:** Início · Sobre mim · Habilidades · Projetos · Experiência Profissional · Certificações · Contatos

**Destaques:**
- Menu de ícones que se expande e mostra o nome da seção ao clicar
- Cards de habilidades, projetos (com banner), experiências (com logo da instituição) e certificações (com logo de quem emitiu)
- Animação suave das seções ao rolar a página
- Layout responsivo para celular

## ✏️ Como atualizar o conteúdo

Todo o conteúdo vem do arquivo [`data/profile.json`](data/profile.json). Para atualizar o site, basta editar esse arquivo:

| Campo | O que controla |
|---|---|
| `name`, `job`, `location`, `email`, `photo` | Topo da página |
| `about` | Parágrafos do "Sobre mim" |
| `skills.hardSkills` / `skills.softSkills` | Tecnologias (com logo) e habilidades pessoais |
| `languages` | Idiomas |
| `portfolio` | Projetos (`name`, `url`, `banner`) |
| `professionalExperience` | Experiências (`name`, `period`, `description`, `logo`) |
| `certifications` | Certificações (`name`, `issuer`, `year`, `url`, `logo`, `linkLabel`) |

## ▶️ Como rodar localmente

Abra a pasta do projeto com um servidor local (por exemplo, a extensão **Live Server** do VS Code) e acesse o endereço indicado.

> É preciso usar um servidor: abrindo o `index.html` direto pelo navegador, o `profile.json` não é carregado.
