import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useAuthStore } from "../../hooks/useAuthStore";
import { authInputSchema, type AuthInput } from "../../utils/validators";
import { GoogleIcon } from "./GoogleIcon";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";
import { Modal } from "../ui/Modal";
import { SegmentedControl } from "../ui/SegmentedControl";

type Mode = "signin" | "signup";

export function AuthModal() {
  const { isAuthModalOpen, closeAuthModal, signInWithGoogle, signInWithEmail, signUpWithEmail } =
    useAuthStore();
  const [mode, setMode] = useState<Mode>("signin");
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<AuthInput>({
    resolver: zodResolver(authInputSchema),
    defaultValues: { email: "", password: "" },
  });

  function handleClose() {
    reset();
    setSubmitError(null);
    setSuccessMessage(null);
    closeAuthModal();
  }

  function handleModeChange(value: Mode) {
    setMode(value);
    setSubmitError(null);
    setSuccessMessage(null);
  }

  async function handleGoogle() {
    setSubmitError(null);
    const { error } = await signInWithGoogle();
    if (error) setSubmitError(error);
  }

  const onSubmit = handleSubmit(async ({ email, password }) => {
    setSubmitError(null);
    setSuccessMessage(null);

    const { error } =
      mode === "signin"
        ? await signInWithEmail(email, password)
        : await signUpWithEmail(email, password);

    if (error) {
      setSubmitError(error);
      return;
    }

    if (mode === "signup") {
      setSuccessMessage("Conta criada! Verifique seu e-mail para confirmar o acesso.");
    }
  });

  return (
    <Modal open={isAuthModalOpen} onClose={handleClose}>
      <h2 className="font-display text-2xl text-ink">
        {mode === "signin" ? "Entrar" : "Criar conta"}
      </h2>
      <p className="mt-1.5 text-sm text-ink-soft">
        Salve sua simulação e adicione amortizações extraordinárias.
      </p>

      <div className="mt-5">
        <SegmentedControl<Mode>
          label="Acesso"
          value={mode}
          onChange={handleModeChange}
          options={[
            { value: "signin", label: "Entrar" },
            { value: "signup", label: "Criar conta" },
          ]}
        />
      </div>

      <Button
        type="button"
        variant="secondary"
        onClick={handleGoogle}
        className="mt-5 w-full justify-center"
      >
        <GoogleIcon size={16} />
        Continuar com Google
      </Button>

      <div className="my-5 flex items-center gap-3 text-xs uppercase tracking-[0.08em] text-ink-soft">
        <span className="h-px flex-1 bg-line" />
        ou
        <span className="h-px flex-1 bg-line" />
      </div>

      <form onSubmit={onSubmit} className="flex flex-col gap-4">
        <Input
          label="E-mail"
          type="email"
          autoComplete="email"
          error={errors.email?.message}
          {...register("email")}
        />
        <Input
          label="Senha"
          type="password"
          autoComplete={mode === "signin" ? "current-password" : "new-password"}
          error={errors.password?.message}
          {...register("password")}
        />

        {submitError && <p className="text-sm text-amber">{submitError}</p>}
        {successMessage && <p className="text-sm text-sage">{successMessage}</p>}

        <Button type="submit" disabled={isSubmitting} className="justify-center">
          {mode === "signin" ? "Entrar" : "Criar conta"}
        </Button>
      </form>
    </Modal>
  );
}
