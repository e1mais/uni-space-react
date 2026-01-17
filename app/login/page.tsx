"use client";

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Controller, useForm } from "react-hook-form";
import * as z from "zod";

import { Button } from "@/components/ui/button";
import {
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

const formSchema = z.object({
  username: z
    .string()
    .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Email no valido")
    .nonempty("El correo es requerido"),
  password: z.string().nonempty("La contraseña es requerida"),
});

function onSubmit(data: z.infer<typeof formSchema>) {
  toast("You submitted the following values:", {
    description: (
      <pre className="bg-code text-code-foreground mt-2 w-[320px] overflow-x-auto rounded-md p-4">
        <code>{JSON.stringify(data, null, 2)}</code>
      </pre>
    ),
    position: "bottom-right",
    classNames: {
      content: "flex flex-col gap-2",
    },
    style: {
      "--border-radius": "calc(var(--radius)  + 4px)",
    } as React.CSSProperties,
  });
}

export default function Login() {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  const passwordRef = React.useRef<HTMLInputElement>(null);

  const handleCheckBoxChange = (checked: boolean) => {
    if (passwordRef.current) {
      passwordRef.current.type = checked ? "text" : "password";
    }
  };

  const onSubmit = (data: z.infer<typeof formSchema>) => {
    console.log({ data });
    toast("You submitted the following values:", {
      description: (
        <pre className="bg-code text-code-foreground mt-2 w-[320px] overflow-x-auto rounded-md p-4">
          <code>{JSON.stringify(data, null, 2)}</code>
        </pre>
      ),
      position: "bottom-right",
      classNames: {
        content: "flex flex-col gap-2",
      },
      style: {
        "--border-radius": "calc(var(--radius)  + 4px)",
      } as React.CSSProperties,
    });
  };

  return (
    <div className="flex w-full min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <section className="flex flex-col min-h-1/2 w-4/5 justify-center items-center p-8 space-y-4">
        <div className="text-card-foreground flex flex-col gap-6 rounded-2xl border py-12 w-11/12 sm:max-w-md">
          <CardHeader>
            <CardTitle className="text-center">Iniciar Sesión</CardTitle>
            <CardDescription className="text-center">
              Ingrese sus credenciales para iniciar sesión.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form
              id="form-rhf-demo"
              className="pl-5 pr-5 pt-2"
              onSubmit={form.handleSubmit(onSubmit)}
            >
              <FieldGroup>
                <Controller
                  name="username"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="form-rhf-demo-username">
                        Correo Institucional
                      </FieldLabel>
                      <Input
                        {...field}
                        id="form-rhf-demo-username"
                        aria-invalid={fieldState.invalid}
                        placeholder="correo@ejemplo.com"
                        autoComplete="off"
                      />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
                <Controller
                  name="password"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel
                        className="font-thin text-sm"
                        htmlFor="form-rhf-demo-password"
                      >
                        Contraseña
                      </FieldLabel>
                      <Input
                        {...field}
                        id="form-rhf-demo-password"
                        type="password"
                        aria-invalid={fieldState.invalid}
                        placeholder="••••••••"
                        ref={passwordRef}
                      />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Checkbox
                      id="show-password-checkbox"
                      onCheckedChange={handleCheckBoxChange}
                    ></Checkbox>
                    <Label htmlFor="show-password-checkbox">
                      Mostrar Contraseña
                    </Label>
                  </div>
                </div>
              </FieldGroup>
            </form>
          </CardContent>
          <CardFooter className="w-full flex-row-reverse items-center justify-evenly pb-8">
            <Button
              type="submit"
              form="form-rhf-demo"
              className="min-w-fit w-fit bg-blue-950 hover:bg-blue-800 text-white"
            >
              Iniciar Sesión
            </Button>
            <Button
              type="submit"
              form="form-rhf-demo"
              className="min-w-fit w-fit bg-white hover:bg-gray-100 text-black border border-blue-950 "
            >
              Registrarse
            </Button>
          </CardFooter>
          <a
            href="#"
            className="text-center text-gray-400 hover:text-blue-950 underline text-sm"
          >
            ¿Olvidaste tu contraseña?
          </a>
        </div>
      </section>
      <section className="hidden lg:block h-screen w-full bg-[url('/RUSB.png')] bg-cover bg-center bg-no-repeat"></section>
    </div>
  );
}
