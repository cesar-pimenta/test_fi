import FundForm from '../components/FundForm';

export default function Home() {
  return (
    <div>
      <h1>Cadastro de Fundos</h1>
      <FundForm />
      {/* Aqui pode adicionar componente de listagem dos fundos */}
    </div>
  );
}