"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { RefreshCwIcon } from "lucide-react";
import { REGEXP_ONLY_DIGITS } from "input-otp";
import { toast } from "sonner";

export default function InputOTPForm() {
  const [otp, setOtp] = useState("");

  const handleOtpSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    toast.success(`Código de verificación ingresado: ${otp}`, {
      description: "¡Código verificado exitosamente!",
    });
  };
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <section className="invisible md:visible flex items-center justify-center h-screen w-full bg-[url('/RUSB.png')] bg-cover bg-center bg-no-repeat blur-xl"></section>
      <Card className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 mx-auto max-w-md">
        <CardHeader>
          <CardTitle>Verificar tu identidad</CardTitle>
          <CardDescription>
            Ingresa el código de verificación que enviamos a tu dirección de
            correo electrónico:{" "}
            <span className="font-medium text-blue-900">
              *****@uni.edu.com.ni
            </span>
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Field>
            <div className="flex items-center justify-between">
              <FieldLabel htmlFor="otp-verification">
                Código de verificación
              </FieldLabel>
              <Button variant="outline" size="sm">
                <RefreshCwIcon />
                Reenviar código
              </Button>
            </div>
            <InputOTP
              maxLength={6}
              id="otp-verification"
              pattern={REGEXP_ONLY_DIGITS}
              value={otp}
              onChange={(value) => setOtp(value)}
              required
            >
              <InputOTPGroup className="*:data-[slot=input-otp-slot]:h-12 *:data-[slot=input-otp-slot]:w-11 *:data-[slot=input-otp-slot]:text-xl">
                <InputOTPSlot index={0} />
                <InputOTPSlot index={1} />
                <InputOTPSlot index={2} />
              </InputOTPGroup>
              <InputOTPSeparator className="mx-2" />
              <InputOTPGroup className="*:data-[slot=input-otp-slot]:h-12 *:data-[slot=input-otp-slot]:w-11 *:data-[slot=input-otp-slot]:text-xl">
                <InputOTPSlot index={3} />
                <InputOTPSlot index={4} />
                <InputOTPSlot index={5} />
              </InputOTPGroup>
            </InputOTP>
            <FieldDescription>
              <a href="#">
                No tengo acceso a esta dirección de correo electrónico.
              </a>
            </FieldDescription>
          </Field>
        </CardContent>
        <CardFooter>
          <Field>
            <Button type="submit" className="w-full" onClick={handleOtpSubmit}>
              Verificar
            </Button>
            <div className="text-muted-foreground text-sm">
              ¿Problemas para iniciar sesión?{" "}
              <a
                href="#"
                className="hover:text-primary underline underline-offset-4 transition-colors"
              >
                Contactar a soporte
              </a>
            </div>
          </Field>
        </CardFooter>
      </Card>
    </div>
  );
}
