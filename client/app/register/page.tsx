"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import FieldInput from "../components/field-input";
import SubmitButton from "../components/submit-button";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    email: "",
    password: "",
    firstName: "",
    lastName: "",
    companyName: "",
  });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = async (e: React.SyntheticEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const data = await res.json();
        setError(data.message ?? "Kayıt sırasında bir hata oluştu.");
        return;
      }

      router.push("/login");
    } catch {
      setError("Sunucuya bağlanılamadı.");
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
            Hemen başlayın,<br />ücretsiz deneyin
          </h1>
          <p className="text-blue-200 text-lg">
            Firmanız için hesap açın, maliyetlerinizi anında takip etmeye başlayın.
          </p>
        </div>
        <p className="text-blue-300 text-sm">© 2026 Maliyet Sistemi.</p>
      </div>

      <div className="flex w-full lg:w-1/2 items-center justify-center p-8 bg-white dark:bg-zinc-950">
        <div className="w-full max-w-sm">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mb-1">
              Hesap oluşturun
            </h2>
            <p className="text-zinc-500 text-sm">Firmanız için yeni hesap açın</p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex gap-3">
              <FieldInput
                label="Ad"
                type="text"
                placeholder="Adınız"
                value={form.firstName}
                onChange={handleChange("firstName")}
                required
              />
              <FieldInput
                label="Soyad"
                type="text"
                placeholder="Soyadınız"
                value={form.lastName}
                onChange={handleChange("lastName")}
              />
            </div>

            <FieldInput
              label="Firma Adı"
              type="text"
              placeholder="Firmanızın adı"
              value={form.companyName}
              onChange={handleChange("companyName")}
              required
            />

            <FieldInput
              label="E-posta"
              type="email"
              placeholder="ornek@firma.com"
              value={form.email}
              onChange={handleChange("email")}
              required
            />

            <FieldInput
              label="Şifre"
              type="password"
              placeholder="En az 6 karakter"
              value={form.password}
              onChange={handleChange("password")}
              required
            />

            {error && (
              <p className="text-red-500 text-sm text-center">{error}</p>
            )}

            <SubmitButton isLoading={isLoading} loadingText="Kaydediliyor...">
              Kayıt Ol
            </SubmitButton>

            <p className="text-center text-sm text-zinc-500">
              Zaten hesabınız var mı?{" "}
              <Link href="/login" className="text-blue-600 font-semibold hover:underline">
                Giriş yapın
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
