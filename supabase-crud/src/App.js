import React, { useEffect, useState } from "react";
import { supabase } from "./supabase/client";

function App() {
  const [clientes, setClientes] = useState([]);
  const [form, setForm] = useState({ nome: "", email: "", telefone: "" });

  // Carregar os dados ao iniciar
  useEffect(() => {
    fetchClientes();
  }, []);

  const fetchClientes = async () => {
    const { data, error } = await supabase.from("Clientes").select();
    if (error) console.error(error);
    else setClientes(data);
  };

  const addCliente = async () => {
    const { data, error } = await supabase.from("Clientes").insert([form]);
    if (error) console.error(error);
    else {
      setForm({ nome: "", email: "", telefone: "" });
      fetchClientes();
    }
  };

  const deleteCliente = async (id) => {
    const { error } = await supabase.from("Clientes").delete().eq("id", id);
    if (error) console.error(error);
    else fetchClientes();
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Clientes</h1>

      <input
        placeholder="Nome"
        value={form.nome}
        onChange={(e) => setForm({ ...form, nome: e.target.value })}
      />
      <br />
      <input
        placeholder="Email"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />
      <br />
      <input
        placeholder="Telefone"
        value={form.telefone}
        onChange={(e) => setForm({ ...form, telefone: e.target.value })}
      />
      <br />
      <button onClick={addCliente}>Adicionar</button>

      <ul>
        {clientes.map((cliente) => (
          <li key={cliente.id}>
            {cliente.nome} - {cliente.email} - {cliente.telefone}
            <button onClick={() => deleteCliente(cliente.id)}>Excluir</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
