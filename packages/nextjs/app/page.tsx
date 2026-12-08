"use client";

import Link from "next/link";
import { useAccount } from "wagmi";
import { useScaffoldReadContract } from "~~/hooks/scaffold-eth";

export default function Home() {
  const { address } = useAccount();

  const { data: registered } = useScaffoldReadContract({
    contractName: "EventRegistration",
    functionName: "isRegistered",
    args: [address],
    watch: true,
    query: { enabled: !!address },
  });

  const { data: count } = useScaffoldReadContract({
    contractName: "EventRegistration",
    functionName: "getParticipantCount",
    watch: true,
  });

  return (
    <main className="max-w-3xl w-full mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">Регистрация на мероприятие</h1>

      <div className="bg-base-100 border rounded-lg p-6 mb-4">
        <h2 className="text-xl font-bold">Студенческий семинар</h2>
        <p>Регистрация участников мероприятия.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-4 mb-6">
        <div className="bg-base-100 border rounded-lg p-6">
          <h2>Количество участников</h2>
          <p className="text-3xl font-bold">{count?.toString() ?? "--"}</p>
        </div>

        <div className="bg-base-100 border rounded-lg p-6">
          <h2>Ваш статус</h2>
          <p className="font-bold">
            {!address
              ? "Подключите кошелёк"
              : registered === undefined
                ? "Загрузка..."
                : registered
                  ? "Зарегистрирован"
                  : "Не зарегистрирован"}
          </p>
        </div>
      </div>

      <Link href="/register" className="btn btn-primary">
        Перейти к регистрации
      </Link>
    </main>
  );
}
