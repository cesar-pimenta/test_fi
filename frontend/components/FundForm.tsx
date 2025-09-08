import React, { useState } from 'react';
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

export default function FundForm() {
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

    if (!form.fund_cnpj || !validateCNPJ(form.fund_cnpj)) {
      setError('CNPJ inválido ou não informado.');
      return;
    }
    if (!form.fund_class) {
      setError('Classe do fundo é obrigatória.');
      return;
    }
    if (!form.fund_strategy) {
      setError('Estratégia do fundo é obrigatória.');
      return;
    }

    try {
      await api.post('funds/', form);
      setSuccess('Fundo cadastrado com sucesso!');
      setForm({
        fund_cnpj: '',
        fund_class: '',
        fund_strategy: '',
        fund_notes: '',
        reports: [],
        quantum_master_code: '',
        master_fund_cnpj: '',
      });
    } catch (err: any) {
      setError(JSON.stringify(err.response?.data) || 'Erro ao cadastrar fundo.');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="fund_cnpj" value={form.fund_cnpj} onChange={handleChange} placeholder="CNPJ do fundo" />
      <input name="fund_class" value={form.fund_class} onChange={handleChange} placeholder="Classe ANBIMA" />
      <textarea name="fund_strategy" value={form.fund_strategy} onChange={handleChange} placeholder="Estratégia" />
      <textarea name="fund_notes" value={form.fund_notes} onChange={handleChange} placeholder="Observações" />
      <input name="quantum_master_code" value={form.quantum_master_code} onChange={handleChange} placeholder="Código Quantum Master" />
      <input name="master_fund_cnpj" value={form.master_fund_cnpj} onChange={handleChange} placeholder="CNPJ Master" />
      <button type="submit">Cadastrar Fundo</button>
      {error && <div style={{color: 'red'}}>{error}</div>}
      {success && <div style={{color: 'green'}}>{success}</div>}
    </form>
  );
}