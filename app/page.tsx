import LoginButton from "./components/LoginButton";

export default function Home() {
  return (
    <div className="h-screen flex flex-col items-center justify-center bg-gray-100">

      <h1 className="text-4xl font-bold mb-4">
        Sistema de Gestión Contable
      </h1>

      <p className="text-lg text-gray-600 mb-8">
        Administración de clientes de tu estudio contable
      </p>

      <LoginButton />

    </div>
  );
}

