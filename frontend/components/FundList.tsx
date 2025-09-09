import React, { useEffect, useState } from 'react';
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import { api } from '../services/api';

interface Fund {
  id: number;
  fund_cnpj: string;
  fund_class: string;
  fund_strategy: string;
  deleted?: boolean;
  fund_notes?: string;
  quantum_master_code?: string;
  master_fund_cnpj?: string;
}

export default function FundList({ onEdit, onAdd }: { onEdit: (fund: Fund) => void, onAdd: () => void }) {
  const [showModal, setShowModal] = useState(false);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [funds, setFunds] = useState<Fund[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('funds/')
      .then(res => {
        // Filtra fundos não deletados
        setFunds(res.data.filter((fund: Fund) => !fund.deleted));
      })
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id: number) => {
  // Marcar como deletado via PATCH
  await api.patch(`/funds/${id}/`, { deleted: true });
  setFunds(funds.filter(fund => fund.id !== id));
  setShowModal(false);
  setSelectedId(null);
  };

  return (
    <div className="container mt-5">
      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Confirmar exclusão</Modal.Title>
        </Modal.Header>
        <Modal.Body>Deseja realmente excluir este fundo?</Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Cancelar
          </Button>
          <Button variant="danger" onClick={() => selectedId && handleDelete(selectedId)}>
            Excluir
          </Button>
        </Modal.Footer>
      </Modal>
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
                    <button onClick={() => { setSelectedId(fund.id); setShowModal(true); }} className="btn btn-danger btn-sm">
                      Deletar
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