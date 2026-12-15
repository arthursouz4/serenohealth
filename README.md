# Serenohealth

/skill:migrate-external-project Source: code archive. Migrate the attached project into Lovable.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://serenohealth.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/cb5721d7-93a7-41ba-ac20-1bfaba2b5f2f).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
# Sereno: aplicativo de bem-estar emocional e autocuidado

**Aplicação:** [Sereno](https://serenohealth.lovable.app)

## Resumo

O Sereno é uma aplicação voltada ao bem-estar emocional e ao autocuidado. Seu propósito é reunir, em um único ambiente digital, recursos que auxiliem no reconhecimento das emoções, no registro de reflexões pessoais e na construção de hábitos saudáveis. A aplicação disponibiliza ferramentas de acompanhamento do humor, exercícios de respiração guiada, conteúdos educativos e um espaço de escrita livre. A experiência é acompanhada pela Flora, mascote que apresenta mensagens de acolhimento e orientações de navegação.

**Palavras-chave:** bem-estar emocional; autocuidado; autoconhecimento; saúde emocional; aplicação web.

## 1. Apresentação do projeto

O projeto Sereno foi desenvolvido a partir da percepção de que situações de estresse e ansiedade fazem parte da rotina de muitas pessoas e nem sempre são reconhecidas ou expressas com facilidade. Além disso, as atividades cotidianas podem reduzir o tempo dedicado ao autocuidado. Nesse contexto, a proposta é oferecer recursos simples que incentivem a observação dos próprios sentimentos e a adoção de pequenas práticas de cuidado.

A aplicação foi concebida para pessoas interessadas em compreender melhor suas emoções e desenvolver hábitos de autocuidado. Seu uso não depende de diagnóstico ou condição clínica específica, pois também pode servir como instrumento de reflexão e organização da rotina. O Sereno tem finalidade informativa e de apoio ao autocuidado; não substitui avaliação, diagnóstico ou acompanhamento realizado por profissionais de saúde.

## 2. Objetivo

O objetivo do Sereno é incentivar o autoconhecimento e o cuidado com o bem-estar emocional por meio da integração de ferramentas de registro de sentimentos, respiração guiada, acompanhamento de hábitos e consulta a conteúdos educativos em uma única aplicação.

## 3. Funcionalidades da aplicação

### 3.1 Diário: emoções e reflexões

O Diário permite que o usuário registre como está se sentindo e associe esse registro a acontecimentos ou contextos do dia. A seleção de humor contempla cinco estados: Feliz, Calma, Ansiosa, Triste e Cansada. Também é possível selecionar tags relacionadas a estudo, família, saúde, amigos e trabalho, além de escrever uma reflexão em campo de texto livre.

Os registros são apresentados em um histórico armazenado no navegador. A tela também contém uma representação visual da tendência semanal do humor. Na versão atual, os pontos exibidos nesse gráfico são dados ilustrativos definidos previamente no código e não correspondem a uma consolidação automática do histórico de registros. A Flora apresenta mensagens de acolhimento e pode sugerir o acesso a outras áreas conforme o humor selecionado.

### 3.2 Auto-cuidados: respiração e hábitos

A área de Auto-cuidados reúne exercícios de respiração guiada e ferramentas de acompanhamento de hábitos. Estão disponíveis dois ritmos de respiração: Calma (4-4-6), composto por quatro segundos de inspiração, quatro segundos de retenção e seis segundos de expiração; e Sono (4-7-8), composto por quatro segundos de inspiração, sete segundos de retenção e oito segundos de expiração.

Durante o exercício, a interface apresenta a etapa da respiração e sua contagem regressiva. A Flora em três dimensões acompanha visualmente a atividade. A mesma área permite marcar hábitos concluídos, visualizar o progresso diário e adicionar hábitos personalizados com título e descrição.

### 3.3 Conteúdo: materiais educativos

A seção Conteúdo funciona como uma biblioteca de materiais relacionados ao bem-estar emocional. Os artigos estão organizados em categorias como Ansiedade, Sono, Autoestima e Mindfulness. A pesquisa por palavras-chave e os filtros de categoria auxiliam na localização dos materiais. A interface também apresenta conteúdos recomendados de acordo com o humor selecionado pelo usuário.

Cada material apresenta informações de identificação e estimativa de leitura. O usuário pode salvar artigos como favoritos e abrir um modo de leitura dedicado, no qual são exibidos o texto e as orientações práticas correspondentes.

### 3.4 Desabafo: espaço de escrita e acolhimento

O Espaço de Desabafo disponibiliza sugestões de frases para auxiliar o início da escrita e um campo livre no qual o usuário pode expressar pensamentos e sentimentos. Após o envio do texto, a Flora apresenta uma mensagem de acolhimento. Também existe uma opção para limpar o conteúdo escrito.

Na implementação atual, a resposta da Flora é selecionada no próprio front-end por uma função baseada em palavras-chave presentes no texto. Portanto, esse recurso não corresponde a uma conversa com um modelo de inteligência artificial ou a um atendimento profissional. O texto do desabafo é mantido temporariamente na interface para a geração da resposta e não integra os dados persistidos pelo mecanismo de armazenamento do Diário.

### 3.5 Flora, perfil e acessibilidade

A Flora é a mascote que acompanha diferentes áreas da aplicação. Seu modelo tridimensional é renderizado com Three.js e apresenta expressões e movimentos associados aos contextos de uso, como acolhimento e exercícios de respiração. Na tela do Diário, a interação com a mascote também permite alternar as mensagens apresentadas.

O perfil permite editar o nome exibido e consultar indicadores de utilização, como quantidade de registros no Diário, hábitos concluídos, sessões de respiração e artigos salvos. A aplicação disponibiliza ainda opções de conforto visual e acessibilidade: modo escuro, ampliação do texto e redução de movimentos. Também existe uma opção para restaurar os dados locais ao estado inicial.

### 3.6 Autenticação

A aplicação possui telas próprias para login, cadastro e recuperação ou redefinição de senha. A autenticação é integrada ao Supabase Auth e contempla acesso por e-mail e senha, além de opções de autenticação com Google e Lovable, conforme a configuração dos provedores no ambiente utilizado.

## 4. Tecnologias utilizadas

A aplicação foi construída com as seguintes tecnologias e bibliotecas:

- **React e TypeScript:** desenvolvimento da interface e tipagem dos componentes.
- **TanStack Start e TanStack Router:** estrutura da aplicação, inicialização e gerenciamento de rotas.
- **Vite:** ambiente de desenvolvimento e processo de build.
- **Tailwind CSS:** estilização da interface.
- **Radix UI:** componentes de interface com recursos de acessibilidade.
- **Motion:** animações e transições.
- **Three.js:** renderização da mascote Flora em três dimensões.
- **Supabase Auth:** autenticação de usuários.
- **Vitest e Testing Library:** execução de testes automatizados.
- **Bun:** instalação de dependências e execução dos scripts do projeto.
- **Drizzle ORM:** estrutura de esquema e suporte a recursos relacionados ao banco de dados presentes no projeto.

## 5. Organização dos arquivos

A estrutura principal do repositório está organizada da seguinte forma:

```text
serenohealth-main/
├── public/                       # Arquivos públicos da aplicação
├── src/
│   ├── assets/                   # Referências a imagens e recursos visuais
│   ├── components/
│   │   └── ui/                   # Componentes reutilizáveis de interface
│   ├── hooks/                    # Hooks compartilhados
│   ├── integrations/
│   │   ├── lovable/              # Integração com Lovable
│   │   └── supabase/             # Cliente, autenticação e tipos do Supabase
│   ├── lib/                      # Funções utilitárias e tratamento de erros
│   ├── routes/                   # Rotas da aplicação
│   │   ├── __root.tsx            # Estrutura raiz das páginas
│   │   ├── auth.tsx              # Rota de autenticação
│   │   ├── index.tsx             # Página principal
│   │   └── reset-password.tsx    # Rota de redefinição de senha
│   ├── sereno/
│   │   ├── auth/                 # Telas, contexto e validações de autenticação
│   │   ├── components/           # Telas e componentes das áreas do Sereno
│   │   ├── data/                 # Conteúdos, hábitos e mensagens da Flora
│   │   ├── hooks/                # Estado e persistência da aplicação
│   │   ├── three/                # Construção do modelo tridimensional da Flora
│   │   └── types/                # Definições de tipos TypeScript
│   ├── test/                     # Testes automatizados
│   ├── routeTree.gen.ts          # Árvore de rotas gerada
│   ├── router.tsx                # Configuração do roteador
│   ├── server.ts                 # Configuração do servidor
│   ├── start.ts                  # Inicialização do TanStack Start
│   └── styles.css                # Estilos globais
├── drizzle/
│   ├── migrations/               # Migrações do banco de dados
│   └── schema.ts                 # Definição do esquema
├── supabase/                     # Configurações do Supabase
├── package.json                 # Dependências e scripts
├── bun.lock                      # Arquivo de lock do Bun
├── vite.config.ts                # Configuração do Vite
└── vitest.config.ts              # Configuração do Vitest
```

## 6. Instalação e execução

### 6.1 Requisitos

Para executar o projeto localmente, é necessário ter o Bun instalado e acesso a um projeto Supabase configurado para os recursos de autenticação utilizados pela aplicação.

### 6.2 Clonagem do repositório

```bash
git clone <URL_DO_REPOSITORIO>
cd serenohealth-main
```

Substitua `<URL_DO_REPOSITORIO>` pelo endereço do repositório no GitHub.

### 6.3 Instalação das dependências

```bash
bun install
```

### 6.4 Configuração das variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto e informe os dados públicos de conexão do Supabase:

```env
VITE_SUPABASE_URL=https://SEU_PROJETO.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=SUA_CHAVE_PUBLICAVEL
```

Os valores devem ser obtidos nas configurações do projeto Supabase. Os provedores de autenticação utilizados, incluindo Google e Lovable, também precisam estar configurados no ambiente correspondente. Não inclua chaves privadas ou arquivos `.env` no repositório público.

### 6.5 Inicialização

```bash
bun run dev
```

Após a inicialização, o endereço local de acesso será informado no terminal.

## 7. Scripts disponíveis

| Comando | Descrição |
| --- | --- |
| `bun run dev` | Inicia o ambiente de desenvolvimento. |
| `bun run build` | Gera a versão de produção. |
| `bun run preview` | Executa uma prévia da versão de produção. |
| `bun run lint` | Analisa o código com ESLint. |
| `bun run test` | Executa os testes automatizados. |
| `bun run test:watch` | Executa os testes em modo de observação. |

## 8. Armazenamento de dados e privacidade

Na versão atual, os registros do Diário, as configurações de perfil, os hábitos, os artigos salvos e a contagem de sessões de respiração são armazenados no `localStorage` do navegador. Dessa forma, esses dados permanecem no navegador e no dispositivo utilizados e não são sincronizados automaticamente entre diferentes dispositivos ou contas. A autenticação pelo Supabase é um recurso separado desse armazenamento local.

O Espaço de Desabafo utiliza processamento local no front-end para selecionar uma resposta da Flora. O texto digitado não é gravado no conjunto de dados persistido pelo estado principal da aplicação. Ainda assim, a indicação visual de privacidade apresentada na interface não deve ser interpretada como uma certificação ou garantia independente de segurança da informação.

## 9. Considerações finais

O Sereno reúne funcionalidades de registro emocional, práticas de respiração, acompanhamento de hábitos e consulta a materiais educativos com o propósito de facilitar pequenas iniciativas de autocuidado. A integração dessas ferramentas em uma única aplicação busca tornar o acesso aos recursos mais simples e estimular a atenção ao próprio bem-estar.

Como continuidade do projeto, podem ser consideradas melhorias na personalização dos recursos, na ampliação da biblioteca de conteúdos e na evolução das formas de acompanhamento dos registros. A proposta central permanece oferecer um ambiente digital de apoio à reflexão e ao autocuidado, respeitando o ritmo e as necessidades de cada usuário.
