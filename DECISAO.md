# Decisões Técnicas do Projeto Fiserv

## Estrutura do Projeto
- Separação em três módulos principais: backend (Django), frontend (Next.js) e orquestração de ingestão (Airflow).
- Uso de Docker Compose para facilitar o desenvolvimento e integração entre os serviços.

## Backend
- Framework escolhido: Django + Django REST Framework pela robustez, facilidade de integração com bancos relacionais e comunidade ativa.
- Banco de dados: PostgreSQL, por ser confiável, escalável e bem suportado pelo Django.
- Deleção lógica de fundos: uso do campo `deleted` para evitar perda de dados e permitir auditoria.
- Validação de CNPJ: implementada para garantir unicidade, ignorando o próprio registro em edições.
- API RESTful para integração com frontend e Airflow.

## Frontend
- Framework escolhido: Next.js, por permitir SSR, SSG e fácil integração com APIs REST.
- Componentização: uso de componentes React para formulários, listas e modais.
- Modal de confirmação para deleção: evita exclusão acidental e segue boas práticas de UX.
- Exclusão lógica: fundos deletados não aparecem na listagem, mas permanecem no banco.

## Airflow
- Orquestrador de ingestão: escolhido por ser padrão de mercado para pipelines de dados.
- Separação dos serviços webserver e scheduler em containers distintos para maior estabilidade.
- Uso de variáveis de ambiente para tokens de autenticação ANBIMA, evitando exposição de segredos no código.
- DAG configurado para ingestão diária dos dados da ANBIMA.

## Segurança
- Uso de `.env` para variáveis sensíveis (tokens, client_id, client_secret).
- Adição de `.gitignore` para evitar versionamento de arquivos sensíveis e diretórios de build.

## Versionamento e Deploy
- Repositório hospedado no GitHub para controle de versão e colaboração.
- README detalhado para onboarding rápido de novos desenvolvedores.
- Orientação para não versionar arquivos `.env` e dados sensíveis.

## Outros Pontos
- Uso de react-bootstrap para modais e botões no frontend, visando agilidade e padronização visual.
- Mensagens de erro e validação amigáveis para o usuário final.
- Estrutura preparada para fácil expansão de funcionalidades (novos endpoints, filtros, etc). 