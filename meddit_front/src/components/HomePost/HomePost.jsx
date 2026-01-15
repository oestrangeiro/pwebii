
import "./style.css";

export default function HomePost(props) {
    const username = props.username ? props.username : "Mateus Almeida";

    return (
        <div
            className="post max-w-xl w-full bg-[#1a1a1b] text-[#d7dadc] 
                       border border-[#343536] rounded-md p-4 
                       flex items-start justify-between gap-3
                       hover:border-[#818384] transition"
            id={props.htmlId ? "individual" : undefined}
        >
            <div
                className="flex-1 cursor-pointer"
                onClick={
                    props.onClick ? () => props.onClick(props.id) : undefined
                }
            >
                {/* Título */}
                <div className="text-base font-semibold text-[#d7dadc] mb-1">
                    {props.title}
                </div>

                {/* Conteúdo */}
                <div className="text-sm text-[#b1b3b5] leading-relaxed">
                    {props.text}
                </div>

                {/* Autor */}
                <div className="text-xs text-[#818384] mt-2">
                    Posted by <span className="hover:underline">u/{username}</span>
                </div>
            </div>

            {/* Botão remover */}
            <button
                className="text-xs text-[#ff4500] hover:underline 
                           hover:text-red-500 transition"
                onClick={(e) => {
                    e.stopPropagation();
                    if (props.onRemove) props.onRemove(props.id);
                }}
                title="Remover post"
            >
                Remover
            </button>
        </div>
    );
}
