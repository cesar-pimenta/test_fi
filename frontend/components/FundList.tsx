import React, { useEffect, useState } from 'react';
import { api } from '../services/api';

interface Fund {
  id: number;
  fund_cnpj: string;
  fund_class: string;
  fund_strategy: string;
  fund_notes?: string;
  quantum_master_code?: string;
  master_fund_cnpj?: string;
}

export default function FundList({ onEdit, onAdd }: { onEdit: (fund: Fund) => void, onAdd: () => void }) {
  const [funds, setFunds] = useState<Fund[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('funds/')
      .then(res => setFunds(res.data))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="container mt-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="h4">Fundos cadastrados</h2>
        <button onClick={onAdd} className="btn btn-success">Adicionar Fundo</button>
      </div>
      {loading ? (
        <div className="alert alert-info">Carregando...</div>
      ) : (
        <div className="table-responsive">
          <table className="table table-bordered table-hover">
            <thead className="table-light">
              <tr>
                <th>CNPJ</th>
                <th>Classe</th>
                <th>Estratégia</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {funds.map(fund => (
                <tr key={fund.id}>
                  <td>{fund.fund_cnpj}</td>
                  <td>{fund.fund_class}</td>
                  <td>{fund.fund_strategy}</td>
                  <td>
                    <button
                      onClick={() => onEdit(fund)}
                      className="btn btn-primary btn-sm me-2"
                    >
                      Editar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}