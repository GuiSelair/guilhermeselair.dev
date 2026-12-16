---
name: code-guideline
description: Orienta branches, commits e pull requests com prefixo feature ou bug, ID de ferramenta de gestão, conventional commits e descrição de PR em português. Proíbe acessar o conteúdo de .env e variações; .env.example pode ser lido. Use ao criar branch, commit ou pull request, ao definir a autoria do commit, ao lidar com arquivo .env, ou quando a atividade tiver ID de Jira, Azure DevOps ou outra ferramenta de gestão.
---

# Orientações de desenvolvimento

Aplique ao criar branch, commit ou pull request, e ao lidar com arquivo de ambiente.

Anuncie no início: "Estou utilizando a skill code-guideline."

Não mencione o Cursor em branch, PR, commit ou coparticipação.

## Arquivos de ambiente

É proibido acessar o conteúdo do arquivo `.env` e das suas variações. Não leia, exiba, cite, copie nem busque valores nesses arquivos, por ferramenta de leitura ou por comando.

Variações proibidas incluem `.env.local`, `.env.development`, `.env.development.local`, `.env.production`, `.env.production.local`, `.env.test`, `.env.test.local`, `.env.staging` e qualquer outro `.env.*` que não seja o exemplo.

O arquivo `.env.example` pode ser lido.

## ID da atividade

Algumas atividades estão ligadas a um ID de ferramenta de gerenciamento de projetos. Quando houver ID, informe-o na branch, no commit e no título do pull request, nos templates abaixo. Copie o ID como a ferramenta o exibe. Não invente ID.

Use o ID quando o usuário informar um, ou quando a branch atual já o carregar. Omita o ID quando o usuário disser que não há, ou quando esta atividade já tiver sido criada sem ID.

Se não ficar claro se a atividade deve ter ID, pergunte antes de criar a branch, o commit ou o pull request.

Na ausência de ID, omita só o segmento do ID. Não deixe colchetes vazios, hífen sobrando ou barra dupla.

## Autoria

Os commits devem ir como se tivessem sido feitos por Guilherme Selair, email `guilherme.selair@gmail.com`.

Não altere `git config`. Passe o nome e o email só naquele commit:

```bash
git -c user.name="Guilherme Selair" -c user.email="guilherme.selair@gmail.com" commit -m "$(cat <<'EOF'
feat[PROJ-42]: add user registration endpoint

EOF
)"
```

Não inclua `Co-authored-by` nem qualquer coparticipação. A mensagem não pode citar o Cursor. Se isso entrar na mensagem, remova antes de considerar o commit pronto.

Depois do commit, confira `git log -1 --format='%an %ae'`. O resultado esperado é `Guilherme Selair guilherme.selair@gmail.com`.

## Branch

Dois prefixos obrigatórios: `feature` ou `bug`.

- Com ID: `<TYPE>/<ID>-<DESCRIPTION>`
- Sem ID: `<TYPE>/<DESCRIPTION>`

`feature` para comportamento novo. `bug` para correção de defeito. Se o tipo não estiver claro, pergunte.

A descrição é breve, em inglês e em kebab-case.

Exemplos:

- `feature/PROJ-42-add-user-registration`
- `bug/fix-null-email-validation`

## Commit

Siga Conventional Commits.

- Com ID: `<TYPE>[<ID>]: <DESCRIPTION>`
- Monorepo, com ID: `<TYPE>[<ID>][<SCOPE>]: <DESCRIPTION>`
- Sem ID: `<TYPE>: <DESCRIPTION>`
- Monorepo, sem ID: `<TYPE>[<SCOPE>]: <DESCRIPTION>`

O tipo do commit não é o prefixo da branch. Não use `feature` nem `bug` como tipo de commit. Tipos: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`.

`<SCOPE>` entra só em monorepo e é o nome do módulo alterado. Fora de monorepo, omita o escopo. Se o módulo não estiver claro, ou a mudança cruzar mais de um módulo, pergunte.

A descrição é breve, no imperativo, em inglês e com no máximo 50 caracteres.

Exemplos:

- `feat[PROJ-42]: add user registration endpoint`
- `feat[PROJ-42][users]: add registration endpoint`
- `fix[users]: reject blank email`
- `fix: reject blank email`

## Pull request

Título:

- Com ID: `<BRANCH TYPE>/<ID> - <DESCRIPTION>`
- Sem ID: `<BRANCH TYPE> - <DESCRIPTION>`

`<BRANCH TYPE>` é o prefixo da branch: `feature` ou `bug`. A descrição vem depois de ` - `.

A descrição é curta, em português. Use substantivação direta ou verbo no presente do indicativo, resumindo o escopo principal em até 70 caracteres.

Exemplo de descrição: `Implementação do endpoint REST para cadastro de usuário`

Exemplos de título:

- `feature/PROJ-42 - Implementação do endpoint REST para cadastro de usuário`
- `bug - Correção da validação de e-mail vazio`

O corpo do pull request é em português e segue o texto abaixo.

## Instruções para o Corpo da Descrição do PR

Gere o texto do corpo do Pull Request seguindo este formato exato, mantendo um tom técnico, impessoal e descritivo:

### 1. Regras de Estilo e Redação
- **Impessoalidade:** Escreva na terceira pessoa ou usando substantivos de ação ("Criação de...", "Adição de...", "Atualização em...", "Remoção de..."). Nunca use primeira pessoa ("Eu criei", "Nós fizemos").
- **Causa e Efeito Técnico:** Sempre que listar uma alteração, conecte a mudança ao seu impacto ou detalhe técnico (ex: *"Validação de payload via Zod, garantindo o retorno HTTP 400 para campos inválidos"*).
- **Precisão:** Cite nomes reais de rotas, métodos HTTP, status codes, tabelas ou classes presentes no contexto/diff.

### 2. Estrutura Obrigatória (Markdown)

Use exatamente estas seções:

#### ## Contexto e Objetivo
Um único parágrafo curto (1 a 2 frases) no formato: `[Substantivo da ação] + [o que foi feito], com [principais mecanismos técnicos]`.
*Exemplo:* "Implementação do endpoint REST para cadastro de usuário, com validação de dados de entrada, hash de senha e retorno HTTP 201."

#### ## Alterações Técnicas
Lista em tópicos (bullet points), iniciando cada item com um substantivo ou verbo no particípio/presente, detalhando o que foi modificado no código:
* Criação da rota `POST /users` no controller de usuários.
* Adição de schema de validação para e-mail único e formato de senha.
* Implementação da camada de serviço com criptografia de senha antes da persistência.
* Inclusão de testes unitários e de integração cobrindo cenários de sucesso e erro.

#### ## Contratos e Comportamentos (Opcional - incluir se houver mudança de API/Banco)
Resumo rápido dos retornos ou impactos esperados:
* **Sucesso:** Retorna `201 Created` com os dados públicos do usuário criado.
* **Erro de validação:** Retorna `400 Bad Request` detalhando os campos inválidos.
* **Conflito:** Retorna `409 Conflict` caso o e-mail já esteja cadastrado.

### 3. O que evitar
- Não explique conceitos básicos de programação (ex: não explique o que é REST ou o que é status 201).
- Não inclua saudações, conclusões genéricas ou checklists vazios, a menos que solicitados.
- Se alguma informação (como testes ou status code específico) não estiver clara no diff, omita em vez de supor.
