"use client"


import { useState } from "react";

interface Usuario {
  id: number;
  nombre: string;
  monto: number;
}

export default function PanelUsuarios(): JSX.Element {
  const [nombre, setNombre] = useState("");
  const [monto, setMonto] = useState("");
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);

  const agregarUsuario = () => {
    if (!nombre || !monto) return;

    const nuevoUsuario: Usuario = {
      id: Date.now(),
      nombre,
      monto: Number(monto),
    };

    setUsuarios([...usuarios, nuevoUsuario]);
    setNombre("");
    setMonto("");
  };

  return (
    <div className="flex h-screen items-center justify-center bg-white">
      <div className="p-6 max-w-2xl w-full bg-white rounded-2xl shadow-lg border border-gray-100">
        <h1 className="text-3xl font-bold mb-6 text-center text-gray-800">Panel de Usuarios</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <input
            type="text"
            placeholder="Nombre del usuario"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            className="border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />

          <input
            type="number"
            placeholder="Monto pagado"
            value={monto}
            onChange={(e) => setMonto(e.target.value)}
            className="border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>

        <button
          onClick={agregarUsuario}
          className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-all duration-200 shadow-md"
        >
          Agregar Usuario
        </button>

        <div className="mt-6">
          <h2 className="text-xl font-semibold mb-4 text-gray-700">Lista de usuarios</h2>
          <div className="overflow-y-auto max-h-80 border rounded-xl p-3 bg-gray-50">
            {usuarios.length === 0 ? (
              <p className="text-gray-500 text-center py-4">No hay usuarios registrados aún.</p>
            ) : (
              <ul className="space-y-3">
                {usuarios.map((u) => (
                  <li
                    key={u.id}
                    className="flex justify-between items-center p-3 bg-white border rounded-lg shadow-sm hover:shadow-md transition duration-150"
                  >
                    <span className="font-medium text-gray-700">{u.nombre}</span>
                    <span className="font-semibold text-green-600">${u.monto}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
