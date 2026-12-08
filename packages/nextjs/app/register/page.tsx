"use client";

import { useState } from "react";
import Link from "next/link";
import { useAccount, usePublicClient } from "wagmi";
import { useScaffoldWriteContract } from "~~/hooks/scaffold-eth";

export default function RegisterPage() {
  const { address, chainId } = useAccount();
  const publicClient = usePublicClient({ chainId: 31337 });

  const [status, setStatus] = useState("");
  const [pending, setPending] = useState(false);

  const { writeContractAsync } = useScaffoldWriteContract({
    contractName: "EventRegistration",
  });

  async function register() {
    setPending(true);
    setStatus("Ожидание подтверждения транзакции...");

    try {
      if (!publicClient) {
        throw new Error("Сеть недоступна");
      }

      const hash = await writeContractAsync({
        functionName: "register",
      });

      if (!hash) {
        throw new Error("Транзакция не отправлена");
      }

      const receipt = await publicClient.waitForTransactionReceipt({
        hash,
      });

      if (receipt.status !== "success") {
        throw new Error("Транзакция отклонена");
      }

      setStatus("Регистрация успешна!");
    } catch (error) {
      const message = error instanceof Error ? error.message : "";

      setStatus(
        message.includes("Already registered")
          ? "Ошибка: вы уже зарегистрированы"
          : "Ошибка регистрации. Транзакция не выполнена.",
      );
    } finally {
      setPending(false);
    }
  }

  return (
    <main className="max-w-xl w-full mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">Регистрация участника</h1>

      <div className="bg-base-100 border rounded-lg p-6">
        <p>Мероприятие: студенческий семинар</p>

        <p className="break-all">Кошелёк: {address ?? "Не подключён"}</p>

        {address && chainId !== 31337 && <p>Переключитесь на сеть Hardhat</p>}

        <button className="btn btn-primary mt-4" onClick={register} disabled={!address || chainId !== 31337 || pending}>
          {pending ? "Подождите..." : "Зарегистрироваться"}
        </button>

        {status && <p className="mt-4">{status}</p>}
      </div>

      <Link href="/" className="btn btn-outline mt-6">
        Вернуться к просмотру
      </Link>
    </main>
  );
}
