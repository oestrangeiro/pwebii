
import { Formik, Form, Field } from "formik";

export default function CommentForm({ onSubmit }) {
    return (
        <div
            className="w-full max-w-xl bg-[#1a1a1b] 
                       border border-[#343536] rounded-md 
                       p-4 mb-6"
        >
            <Formik
                initialValues={{ text: "" }}
                onSubmit={async (values, { resetForm, setSubmitting }) => {
                    await onSubmit(values.text);
                    resetForm();
                    setSubmitting(false);
                }}
            >
                {({ isSubmitting }) => (
                    <Form className="flex flex-col gap-4">
                        {/* Título */}
                        <h2 className="text-sm font-semibold text-[#d7dadc]">
                            Adicionar comentário
                        </h2>

                        {/* Campo */}
                        <Field
                            as="textarea"
                            id="text"
                            name="text"
                            placeholder="O que você acha?"
                            required
                            className="
                                w-full min-h-[80px] resize-y
                                bg-[#272729] text-[#d7dadc]
                                border border-[#343536] rounded-md
                                px-3 py-2 text-sm
                                placeholder:text-[#818384]
                                focus:outline-none focus:border-[#818384]
                                transition
                            "
                        />

                        {/* Botão */}
                        <div className="flex justify-end">
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="
                                    text-sm font-semibold
                                    text-white bg-[#ff4500]
                                    px-4 py-1.5 rounded-full
                                    hover:bg-[#ff571a]
                                    transition
                                    disabled:opacity-60
                                "
                            >
                                {isSubmitting ? "Enviando..." : "Comentar"}
                            </button>
                        </div>
                    </Form>
                )}
            </Formik>
        </div>
    );
}
