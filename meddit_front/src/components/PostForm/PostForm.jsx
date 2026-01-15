
import { Formik, Form, Field } from "formik";
import api from "../../services/api";
import { useNavigate } from "react-router-dom";

export default function PostForm({ onPostCreated }) {
  const navigate = useNavigate();

  return (
    <div className="w-full max-w-md bg-zinc-950 text-zinc-100 rounded-2xl shadow-lg p-8 mb-6 border border-zinc-800">
      <Formik
        initialValues={{ title: "", text: "" }}
        onSubmit={async (values, { resetForm, setSubmitting }) => {
          try {
            await api.post("/posts", values);
            if (onPostCreated) onPostCreated();
            navigate("/");
            resetForm();
          } catch {
            alert("Erro ao criar post");
          } finally {
            setSubmitting(false);
          }
        }}
      >
        {({ isSubmitting }) => (
          <Form className="flex flex-col gap-5">
            
            <h2 className="text-2xl font-extrabold text-orange-500 mb-2 text-center tracking-tight">
              Criar novo post
            </h2>

            {/* Título */}
            <div className="flex flex-col gap-2">
              <label
                htmlFor="title"
                className="text-sm font-semibold text-zinc-300"
              >
                Título
              </label>
              <Field
                id="title"
                name="title"
                placeholder="Digite o título do post"
                className="border border-zinc-800 rounded-lg px-3 py-2 bg-zinc-900 text-zinc-100 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-orange-500 transition"
                required
              />
            </div>

            {/* Texto */}
            <div className="flex flex-col gap-2">
              <label
                htmlFor="text"
                className="text-sm font-semibold text-zinc-300"
              >
                Texto
              </label>
              <Field
                as="textarea"
                id="text"
                name="text"
                placeholder="Digite o conteúdo do post"
                className="border border-zinc-800 rounded-lg px-3 py-2 min-h-[90px] resize-y bg-zinc-900 text-zinc-100 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-orange-500 transition"
                required
              />
            </div>

            {/* Botão */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-2 px-4 py-2 rounded-full bg-orange-600 text-white font-bold hover:bg-orange-500 transition disabled:opacity-60"
            >
              {isSubmitting ? "Enviando..." : "Publicar"}
            </button>

          </Form>
        )}
      </Formik>
    </div>
  );
}
