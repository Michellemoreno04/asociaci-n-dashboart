"use client";
import React from "react";

export default function UserPaymentsDashboard() {
  const users : { name: string, payments: { [key: string]: boolean } }[] = [
    {
      name: "Juan Pérez",
      payments: {
        Enero: true,
        Febrero: true,
        Marzo: false,
        Abril: true,
        Mayo: true,
        Junio: true,
        Julio: false,
        Agosto: true,
        Septiembre: true,
        Octubre: false,
        Noviembre: false,
        Diciembre: false,
      },
    },
    {
      name: "María López",
      payments: {
        Enero: true,
        Febrero: false,
        Marzo: false,
        Abril: true,
        Mayo: true,
        Junio: false,
        Julio: false,
        Agosto: false,
        Septiembre: true,
        Octubre: true,
        Noviembre: false,
        Diciembre: false,
      },
    },
    {
      name: "Carlos Gómez",
      payments: {
        Enero: true,
        Febrero: true,
        Marzo: true,
        Abril: true,
        Mayo: true,
        Junio: true,
        Julio: true,
        Agosto: true,
        Septiembre: true,
        Octubre: true,
        Noviembre: false,
        Diciembre: false,
      },
    },
  ];

  const months = [
    "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
    "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre",
  ];

  return (
    <div className="w-full  bg-gray-100 ">
      <div className=" bg-white shadow-xl rounded-2xl p-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          Historial de Pagos de los Miembros de la Asociación
        </h1>

        <div
  style={{
    maxHeight: "400px",   // puedes ajustar la altura
    overflowY: "auto",
    overflowX: "auto",    // Agregar scroll horizontal
    border: "1px solid #ccc",
    borderRadius: "8px",
  }}
>
          <table className="w-full border border-gray-300" style={{ minWidth: "max-content" }}>
            <thead>
              <tr className="bg-gray-200 text-gray-900">
                <th className="border border-gray-300 px-4 py-2 text-left sticky left-0 bg-gray-200 z-10">Usuario</th>
                {months.map((month) => (
                  <th key={month} className="border border-gray-300 px-4 py-2 text-center whitespace-nowrap">
                    {month}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {users.map((user) => (
                <tr key={user.name}>
                  <td className="border border-gray-300 px-4 py-2 font-medium text-left bg-gray-50 sticky left-0 z-10">
                    {user.name}
                  </td>

                  {months.map((month) => (
                    <td key={month} className="border border-gray-300 px-4 py-2 text-center">
                      {user.payments[month as keyof typeof user.payments] ? (
                        <div className=" mx-auto"> ✅</div>
                      ) : (
                        <div className=" mx-auto "> ❌</div>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-gray-500 text-sm text-center mt-6">
          pagos de Mesualidad del año - {new Date().getFullYear()}
        </p>
      </div>
    </div>
  );
}
