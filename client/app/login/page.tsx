"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import FieldInput from "../components/field-input";
import SubmitButton from "../components/submit-button";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.SyntheticEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const res = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (res?.error) {
        setError("E-posta veya şifre hatalı.");
      } else {
        router.push("/dashboard");
        router.refresh();
      }
    } catch {
      setError("Beklenmeyen bir hata oluştu.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen">
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-blue-600 to-blue-900 flex-col justify-between p-12">
        <span className="text-white font-bold text-2xl tracking-tight">
          Maliyet Sistemi
        </span>
        <div>
          <h1 className="text-white text-4xl font-bold leading-snug mb-4">
            Maliyetlerinizi<br />kontrol altına alın
          </h1>
          <p className="text-blue-200 text-lg">
            Tüm harcamalarınızı tek platformda yönetin, anlık raporlar alın.
          </p>
        </div>
        <p className="text-blue-300 text-sm">© 2026 Maliyet Sistemi.</p>
      </div>

      <div className="flex w-full lg:w-1/2 items-center justify-center p-8 bg-white dark:bg-zinc-950">
        <div className="w-full max-w-sm">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mb-1">
              Tekrar hoş geldiniz
            </h2>
            <p className="text-zinc-500 text-sm">Hesabınıza giriş yapın</p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <FieldInput
              label="E-posta"
              type="email"
              placeholder="ornek@firma.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <FieldInput
              label="Şifre"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            {error && (
              <p className="text-red-500 text-sm text-center">{error}</p>
            )}

            <SubmitButton isLoading={isLoading} loadingText="Giriş yapılıyor...">
              Giriş Yap
            </SubmitButton>

            <p className="text-center text-sm text-zinc-500">
              Hesabınız yok mu?{" "}
              <Link href="/register" className="text-blue-600 font-semibold hover:underline">
                Kayıt olun
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
