# Projeto Fiserv - Ingestão e Gestão de Fundos

Este projeto é composto por três principais módulos:

- **Backend**: API REST em Django para cadastro, edição, deleção lógica e consulta de fundos.
- **Frontend**: Interface web em Next.js para gerenciar fundos, com funcionalidades de cadastro, edição, deleção (com confirmação via modal) e listagem.
- **Airflow**: Orquestrador de ingestão de dados da ANBIMA, automatizando a coleta de informações de fundos.

## Pré-requisitos

- Docker e Docker Compose instalados
- Node.js (apenas para desenvolvimento local do frontend)
- Python 3.12 (apenas para desenvolvimento local do backend)

## Como rodar o projeto

1. **Clone o repositório**
   ```bash
   git clone <url-do-repositorio>
   cd fiserv
   ```

2. **Configure variáveis de ambiente**
   - Edite o arquivo `.env` conforme necessário (exemplo de credenciais, chaves, etc).

3. **Suba todos os serviços com Docker Compose**
   ```bash
   docker compose up --build
   ```
   Isso irá iniciar:
   - Backend Django (porta 8000)
   - Frontend Next.js (porta 3000)
   - Banco de dados PostgreSQL
   - Airflow webserver e scheduler (porta 8080)

4. **Acesse os sistemas**
   - Frontend: [http://localhost:3000](http://localhost:3000)
   - Backend: [http://localhost:8000](http://localhost:8000)
   - Airflow: [http://localhost:8080](http://localhost:8080)

## Funcionalidades

- **Frontend**
  - Listagem de fundos cadastrados (exclui fundos marcados como deletados)
  - Cadastro e edição de fundos
  - Modal de confirmação para deleção lógica (não remove do banco, apenas marca como deletado)
  - Integração com backend via API REST

- **Backend**
  - API RESTful para fundos
  - Validação de CNPJ único (ignora o próprio registro ao editar)
  - Deleção lógica via campo `deleted: true`
  - Integração com Airflow para ingestão de dados externos

- **Airflow**
  - DAG para ingestão automática dos dados da ANBIMA
  - Autenticação OAuth2 e coleta dos dados de fundos

## Desenvolvimento

### Backend

Para rodar localmente:
```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

### Frontend

Para rodar localmente:
```bash
cd frontend
npm install
npm run dev
```

## Observações

- Para deletar um fundo, clique em "Deletar" e confirme no modal. O fundo será marcado como deletado e removido da lista.
- Ao editar um fundo, o CNPJ não pode ser igual ao de outro fundo já cadastrado (exceto o próprio).
- O Airflow faz ingestão automática dos dados da ANBIMA, conforme configurado no DAG.

