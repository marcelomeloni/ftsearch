# 🔍 FT Search

O **FT Search** é uma interface web moderna, rápida e otimizada (PWA) que permite o monitoramento em tempo real da disponibilidade de laboratórios da Faculdade de Tecnologia da Unicamp. 

Desenvolvida com um visual *glassmorphic* premium, a aplicação abandona o aspecto de "projeto acadêmico" para entregar uma experiência que rivaliza ferramentas de alto escalão do mercado.

---

## ✨ Funcionalidades Principais

- **Visual Premium & Dynamic Theme**: Design limpo utilizando a nova engine do **Tailwind CSS v4** em conjunto com a injeção nativa de classes `.dark`. Total fluidez e respeito à preferência do sistema operacional.
- **Microinterações Avançadas**:
  - *Skeleton Loaders* de alta fidelidade para mascarar períodos de latência da API.
  - *Toast Notifications* elegantes desenhados do zero, extinguindo a necessidade de bibliotecas de terceiros inchadas.
  - Animação e feedback ao vivo no botão de CTA e cartões com gradientes interativos.
- **Comunicação Ativa com Backend (*Anti-Cold-Start*)**: Implementação de *Ping-of-Life* focado em PaaS gratuitos (como Render); a UI manda uma pulsação anônima assíncrona para aquecer o container Linux do servidor de Scraping assim que o usuário entra no site.
- **PWA Ready**: Estrutura integral de manifestos (`manifest.json`) presente para que estudantes possam "instalar" o Web App nativamente em smartphones, sem barra de endereços atrapalhando a visualização.
- **Acessibilidade (a11y)**: Regiões de anúncio dinâmicas (`aria-live="polite"`) que narram automaticamente novidades da rede para leitores de tela sem prejudicar a interface visual.

## 🛠 Tecnologias

- **Núcleo App**: [Next.js] (App Router) + [React]
- **Linguagem**: [TypeScript]
- **Visual & Componentes**: [Tailwind CSS v4] + `lucide-react`
- **Toggling**: `next-themes`

## 🚀 Como executar na sua máquina

**1.** Acesse este diretório de frontend em seu próprio terminal:
```bash
cd frontend
```

**2.** Instale as dependências com o seu gerenciador de pacotes:
```bash
npm install
```

**3.** Variáveis de Ambiente (.env):
Faça uma cópia de referência copiando o já existente `.env.example` para `.env` na raiz desse frontend e confirme a URL de comunicação com o seu Backend NodeJS:
```env
NEXT_PUBLIC_API_URL=http://localhost:8080
```

**4.** Suba o ambiente de desenvolvimento local (HMR):
```bash
npm run dev
```

A aplicação agora voará direto no seu http://localhost:3000 com Auto-Refresh ativado!

---
*Arquitetura pensada para um código maduro, escalável e de rápida manutenção.*
