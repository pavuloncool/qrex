import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { AuthForm } from "@/components/auth-form";
import { Container } from "@/components/container";

export const metadata: Metadata = buildMetadata({
  title: "Logowanie do QRex",
  description: "Zaloguj się, aby czytać poradnik i wejść do konta.",
  pathname: "/login",
});

type LoginPageProps = {
  searchParams?: { redirect?: string };
};

export default function LoginPage({ searchParams }: LoginPageProps) {
  const redirectTo = searchParams?.redirect ?? "/account";

  return (
    <Container className="py-12 lg:py-16">
      <AuthForm mode="login" redirectTo={redirectTo} />
    </Container>
  );
}
