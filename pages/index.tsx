'use client';
import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import FundForm from '../components/FundForm';
import FundList from '../components/FundList';

export default function Home() {
  const [showForm, setShowForm] = useState(false);
  const [editFund, setEditFund] = useState<any>(null);

  const handleAdd = () => {
    setEditFund(null);
    setShowForm(true);
  };

  const handleEdit = (fund: any) => {
    setEditFund(fund);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditFund(null);
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-center mt-8">Cadastro de Fundos</h1>
      {showForm ? (
        <div className="max-w-md mx-auto mt-8">
          <FundForm editFund={editFund} onClose={handleCloseForm} />
        </div>
      ) : (
        <FundList onEdit={handleEdit} onAdd={handleAdd} />
      )}
    </div>
  );
}