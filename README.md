# 🔍 Web Scraper Page

<p align="center">
  <img src="https://media.discordapp.net/attachments/1520892831298879551/1528521218322469105/3f149f19-3e82-41bd-96ed-cc383302042d.png?ex=6a672b90&is=6a65da10&hm=07888dec2ae8df68210d701a59bb92dce796353d349310bded2192f5773f4e87&=&format=webp&quality=lossless" alt="Demonstração do Web Scraper" width="800px">
</p>

<p align="center">
  Uma ferramenta web intuitiva baseada em Python para extração automatizada de dados e raspagem de elementos específicos de qualquer página web.
</p>

---

## 🚀 Sobre o Projeto

O **Web-Scraper-Page** é uma aplicação completa (Full-Stack) voltada para a raspagem de dados na web (*web scraping*). Ela oferece uma interface limpa e amigável que elimina a necessidade de usar o terminal para executar scripts de raspagem. O usuário simplesmente insere a URL alvo, seleciona quais elementos HTML deseja minerar e o backend processa e retorna as informações estruturadas em tempo real.

## ✨ Funcionalidades Principais

* **Interface de Extração Direta:** Campo de entrada de texto otimizado para inserção e validação da URL da página alvo.
* **Filtros de Elementos HTML:** Opções via seletores integrados para extrair componentes específicos isoladamente:
  * 📌 **Títulos (h1):** Captura cabeçalhos principais e títulos de artigos.
  * 📝 **Subtítulos (h2):** Minera seções secundárias e divisões de conteúdo.
  * 📄 **Parágrafos (p):** Extrai blocos de texto e corpos de mensagens.
  * 🔗 **Links (a):** Coleta hiperlinks e mapeia caminhos de navegação.
  * 📋 **Todos os textos:** Raspagem textual completa e bruta do documento.
* **Processamento Assíncrono:** Botão dinâmico **Extrair Dados** que faz a ponte de comunicação entre a interface visual e o motor em Python.

## 🛠️ Tecnologias Utilizadas

O projeto integra inteligência de dados no backend com uma interface de usuário responsiva e infraestrutura em nuvem:

* **Python:** Motor lógico do raspador, utilizando bibliotecas de requisição HTTP e análise sintática de HTML (como `BeautifulSoup` ou `Scrapy`).
* **JavaScript (ES6+):** Gerenciamento das interações do formulário, validação de campos e envio de requisições assíncronas (Fetch API) para o servidor.
* **HTML5 & CSS3:** Estrutura moderna de cartões centralizados, tipografia limpa e background em gradiente suave.
* **Procfile:** Configuração de processos que define o comando de inicialização da aplicação para o ambiente de produção.
* **Render:** Plataforma de nuvem utilizada para a hospedagem do servidor, deploy automatizado e entrega contínua do projeto online.

---
<p align="center">Desenvolvido por Gabriel Motta</p>
