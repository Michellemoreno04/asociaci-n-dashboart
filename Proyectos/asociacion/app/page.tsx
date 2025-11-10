import RegisterPayments from "../components/registerPayments";
import IncomeGrowthChart from "../components/chart/incomeGrothChart";
import DashboardInfo from "./dashboartInfo/dashboartInfo";
import Image from "next/image";





export default function Home() {
  const ingresos = [
    { month: "Enero", amount: 200 },
    { month: "Febrero", amount: 350 },
    { month: "Marzo", amount: 420 },
    { month: "Abril", amount: 500 },
    { month: "Mayo", amount: 650 },
    { month: "Junio", amount: 900 },
  ];
  
  return (
    <div className="w-full bg-gray-100 px-6">
<div className="flex flex-row items-center bg-white rounded mb-3   -mx-6  "> {/*aqui hay un padding */}
  <Image 
    src="/images/logo.png" 
    alt="Mi logo"
    width={100}
    height={100}
    className="rounded-full "
  />

  <h1 className="text-2xl font-bold ml-3  ">
    ASOCIACION DE MONTADORES DE MATA DE PALMA 
  </h1>
</div>

       <div className="w-full flex flex-row  gap-20">
       <DashboardInfo totalMembers={15} totalMoney={12000} />
       <IncomeGrowthChart incomeData={ingresos} />
       </div>
      <RegisterPayments />
    </div>
  );
}
