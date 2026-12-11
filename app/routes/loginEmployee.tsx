import { ArrowRight, ArrowUpRight, Lock } from "lucide-react";
import { data, Form, Link, redirect, useNavigation } from "react-router";

// Logos
import LogoSM from "~/src/gadgetFixLogoSM.png";
import LogoMD from "~/src/gadgetFixLogoMD.png";
import LogoLG from "~/src/gadgetFixLogoLG.png";
import imageExample from "~/src/smarthponeServices.png";
import type { Route } from "./+types/loginEmployee";

export const action = async ({ request }: Route.ActionArgs) => {
  const formData = await request.formData();

  const email = formData.get("email");
  const password = formData.get("password");

  if (
    !email ||
    typeof email !== "string" ||
    !password ||
    typeof password !== "string"
  ) {
    return data({ success: false, error: "badCredentials" }, { status: 400 });
  }

  const { createClient } = await import("~/utils/supabase.server");
  const { supabase, headers } = createClient(request);

  // Authenticate user
  const { data: authData, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error || !authData.user) {
    return data(
      { success: false, error: "badCredentials" },
      { status: 401, headers },
    );
  }

  // Verify administrator privileges
  if (authData.user.app_metadata.role !== "admin") {
    await supabase.auth.signOut({ scope: "local" });

    return data(
      { success: false, error: "unauthorized" },
      { status: 403, headers },
    );
  }

  // Redirect to Admin Dashboard
  return redirect("/ru/dashboard", { headers });
};

const LoginForEmployeeRoute = ({ actionData }: Route.ComponentProps) => {
  const { state } = useNavigation();

  return (
    <section className="w-dvw h-dvh bg-blue-50">
      <div className="navbar bg-base-100 shadow-sm">
        <div className="w-full max-w-7xl  flex justify-between items-center mx-auto">
          <picture>
            <source media="(min-width: 1024px)" srcSet={LogoLG} />
            <source media="(min-width: 768px)" srcSet={LogoMD} />
            <img
              src={LogoSM}
              alt="GADGET"
              className="w-28 md:w-36 lg:w-44 h-auto object-contain"
            />
          </picture>

          <Link
            to={`/`}
            className="flex justify-start items-center text-slate-600 gap-1"
          >
            На сайт <ArrowUpRight />{" "}
          </Link>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 xl:items-center gap-8 md:grid-cols-2">
          <div className="md:py-4 hidden md:block">
            <img
              src={imageExample}
              className="w-full h-full xl:min-h-[30rem] object-cover aspect-video rounded-xl"
            />
          </div>

          <div className="w-full lg:w-10/12 xl:w-8/12 border border-blue-200 bg-white rounded-lg p-6">
            <span className="badge bg-blue-50 p-3 text-slate-600 flex justify-start items-center text-sm">
              <Lock size={14} /> Для сотрудников
            </span>

            <h1
              id="services-hero-title"
              className="max-w-xl mt-3 text-balance text-2xl font-extrabold leading-[1.08] tracking-tight text-slate-950"
            >
              Вход в панель управления
            </h1>
            <p className="mt-1 max-w-lg text-base leading-relaxed text-slate-600">
              Введите рабочую почту и пароль.
            </p>

            <Form action="." method="POST" className="space-y-4 mt-2">
              <fieldset className="fieldset pb-0">
                <legend className="fieldset-legend">Э-мейл</legend>
                <input
                  type="email"
                  className="input w-full"
                  placeholder="email@example.com"
                  required
                  name="email"
                />
                {/*<p className="label">Optional</p>*/}
              </fieldset>

              <fieldset className="fieldset">
                <legend className="fieldset-legend">Пароль</legend>
                <input
                  type="password"
                  className="input w-full"
                  placeholder="Введи сюда"
                  required
                  name="password"
                />
                {/*<p className="label">Optional</p>*/}
              </fieldset>

              <button className="w-full btn mx-auto bg-blue-500 text-white rounded-lg">
                {state === "idle" ? (
                  <>
                    Войти <ArrowRight />
                  </>
                ) : (
                  <span className="loading loading-spinner loading-md"></span>
                )}
              </button>

              {/* Message */}
              {actionData && !actionData.success && actionData.error && (
                <p className="text-sm text-red-500 w-full text-center">
                  Неправильные логин или пароль
                </p>
              )}
            </Form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LoginForEmployeeRoute;
