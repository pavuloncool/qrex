import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { AuthForm } from "@/components/auth-form";
import { Container } from "@/components/container";

export const metadata: Metadata = buildMetadata({
  title: "Rejestracja QRex",
  description: "Załóż konto QRex i wejdź do poradnika po zalogowaniu.",
  pathname: "/register",
});

type RegisterPageProps = {
  searchParams?: { redirect?: string };
};

export default function RegisterPage({ searchParams }: RegisterPageProps) {
  const redirectTo = searchParams?.redirect ?? "/account";

  return (
    <Container className="py-12 lg:py-16">
      <AuthForm mode="register" redirectTo={redirectTo} />
    </Container>
  );
}
