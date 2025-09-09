import React, { useState, useEffect } from 'react';
import { api } from '../services/api';

interface FundData {
  fund_cnpj: string;
  fund_class: string;
  fund_strategy: string;
  fund_notes?: string;
  reports?: string[];
  quantum_master_code?: string;
  master_fund_cnpj?: string;
}

export default function FundForm({ editFund, onClose }: { editFund?: any, onClose: () => void }) {
  const [form, setForm] = useState<FundData>({
    fund_cnpj: '',
    fund_class: '',
    fund_strategy: '',
    fund_notes: '',
    reports: [],
    quantum_master_code: '',
    master_fund_cnpj: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (editFund) {
      setForm(editFund);
    }
  }, [editFund]);

  function validateCNPJ(cnpj: string) {
    return /^\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}$/.test(cnpj);
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    console.log('Formulário enviado:', form);

    if (!form.fund_cnpj || !validateCNPJ(form.fund_cnpj)) {
      setError('CNPJ inválido ou não informado.');
      console.log('Validação falhou: CNPJ');
      return;
    }
    if (!form.fund_class) {
      setError('Classe do fundo é obrigatória.');
      console.log('Validação falhou: Classe');
      return;
    }
    if (!form.fund_strategy) {
      setError('Estratégia do fundo é obrigatória.');
      console.log('Validação falhou: Estratégia');
      return;
    }

        try {
          const response = await api.post('funds/', form);
          console.log('Resposta do backend:', response);
          setSuccess('Fundo cadastrado com sucesso!');
          setTimeout(() => {
            onClose();
          }, 1200);
        } catch (err: any) {
          const data = err.response?.data;
          if (data && typeof data === 'object') {
            if (data.fund_cnpj && Array.isArray(data.fund_cnpj)) {
              setError('Já existe um fundo cadastrado com este CNPJ.');
            } else {
              setError('Erro de validação: ' + Object.values(data).flat().join(' '));
            }
          } else {
            setError('Erro ao cadastrar fundo.');
          }
    }
  };

  return (
    <div className="container mt-4 p-4 border rounded bg-white shadow-sm">
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">CNPJ do fundo</label>
          <input name="fund_cnpj" value={form.fund_cnpj} onChange={handleChange} className="form-control" placeholder="CNPJ do fundo" />
        </div>
        <div className="mb-3">
          <label className="form-label">Classe ANBIMA</label>
          <input name="fund_class" value={form.fund_class} onChange={handleChange} className="form-control" placeholder="Classe ANBIMA" />
        </div>
        <div className="mb-3">
          <label className="form-label">Estratégia</label>
          <textarea name="fund_strategy" value={form.fund_strategy} onChange={handleChange} className="form-control" placeholder="Estratégia" />
        </div>
        <div className="mb-3">
          <label className="form-label">Observações</label>
          <textarea name="fund_notes" value={form.fund_notes} onChange={handleChange} className="form-control" placeholder="Observações" />
        </div>
        <div className="mb-3">
          <label className="form-label">Código Quantum Master</label>
          <input name="quantum_master_code" value={form.quantum_master_code} onChange={handleChange} className="form-control" placeholder="Código Quantum Master" />
        </div>
        <div className="mb-3">
          <label className="form-label">CNPJ Master</label>
          <input name="master_fund_cnpj" value={form.master_fund_cnpj} onChange={handleChange} className="form-control" placeholder="CNPJ Master" />
        </div>
        <div className="d-grid gap-2">
          <button type="submit" className="btn btn-primary">Salvar</button>
          <button type="button" onClick={onClose} className="btn btn-secondary">Voltar</button>
        </div>
        {error && <div className="alert alert-danger mt-3">{error}</div>}
        {success && <div className="alert alert-success mt-3">{success}</div>}
      </form>
    </div>
  );
}