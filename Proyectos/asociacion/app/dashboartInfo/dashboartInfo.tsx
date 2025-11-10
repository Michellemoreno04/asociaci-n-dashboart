

export default function DashboardInfo({ totalMembers, totalMoney }: { totalMembers: number, totalMoney: number }) {
  
  
  
  
  
  
    return (
        <div className="flex flex-row md:flex-row gap-6 p-6 bg-white rounded-xl shadow self-start">
      {/* Miembros */}
      <div className="w-[200px] h-[100px] bg-gray-50 rounded-xl p-6 text-center justify-center items-center  shadow-md">
        <h2 className="text-1xl font-semibold">Miembros</h2>
        <p className="text-2xl font-bold mt-2">{totalMembers}</p>
      </div>

      {/* Dinero acumulado */}
      <div className="w-[200px] h-[100px] bg-gray-50 rounded-xl p-6 text-center shadow-md">
        <h2 className="text-1xl font-semibold">Dinero acumulado</h2>
        <p className="text-2xl font-bold mt-2">${totalMoney}</p>
      </div>
    </div>
  );
}
