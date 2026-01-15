
import { Formik, Form, Field, ErrorMessage } from "formik";
import { useNavigate } from "react-router-dom";
import * as Yup from "yup";
import api from "../../services/api";

export default function RegisterPage() {
  const navigate = useNavigate();

  const schema = Yup.object({
    username: Yup.string()
      .min(3, "Mínimo 3 caracteres")
      .required("Obrigatório"),
    password: Yup.string()
      .min(6, "Mínimo 6 caracteres")
      .required("Obrigatório"),
  });

  return (
    <div className="flex justify-center px-4 py-8">
      <div className="max-w-md w-full bg-zinc-950 text-zinc-100 rounded-2xl shadow-lg p-8 border border-zinc-800">
        
        <h1 className="text-2xl font-extrabold text-center text-orange-500 mb-4">
          Criar conta
        </h1>

        <Formik
          initialValues={{ username: "", password: "" }}
          validationSchema={schema}
          onSubmit={async (userRegistry) => {
            try {
              await api.post("/users", userRegistry);
              navigate("/");
            } catch {
              alert("Erro ao criar usuário");
            }
          }}
        >
          {({ isSubmitting }) => (
            <Form className="flex flex-col gap-4" autoComplete="off">

              {/* Usuário */}
              <div>
                <label className="text-sm font-semibold text-zinc-300">
                  Usuário
                </label>
                <Field
                  name="username"
                  placeholder="Nome de usuário"
                  className="mt-1 block w-full border border-zinc-800 rounded-lg px-3 py-2 bg-zinc-900 text-zinc-100 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-orange-500 transition"
                />
                <ErrorMessage name="username">
                  {(msg) => (
                    <div className="text-sm text-red-500 mt-1">
                      {msg}
                    </div>
                  )}
                </ErrorMessage>
              </div>

              {/* Senha */}
              <div>
                <label className="text-sm font-semibold text-zinc-300">
                  Senha
                </label>
                <Field
                  name="password"
                  type="password"
                  placeholder="Senha"
                  className="mt-1 block w-full border border-zinc-800 rounded-lg px-3 py-2 bg-zinc-900 text-zinc-100 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-orange-500 transition"
                  autoComplete="off"
                />
                <ErrorMessage name="password">
                  {(msg) => (
                    <div className="text-sm text-red-500 mt-1">
                      {msg}
                    </div>
                  )}
                </ErrorMessage>
              </div>

              {/* Botão */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-2 px-4 py-2 rounded-full bg-orange-600 text-white font-bold hover:bg-orange-500 transition disabled:opacity-60"
              >
                {isSubmitting ? "Criando..." : "Criar conta"}
              </button>

            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
}
