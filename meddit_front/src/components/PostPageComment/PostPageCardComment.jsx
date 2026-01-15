// import './style.css'

// export default function PostPageCardComment(props) {
//     return (
//         <div
//             className="post max-w-sm bg-white rounded-lg shadow-md p-6 flex items-start justify-between gap-2"
//             id={props.htmlId ? "individual" : undefined}
//         >
//             <div className=" flex-1">
//                 <div className="text-gray-600 texto">{props.text}</div>
//             </div>
//             <button
//                 className="ml-2 px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition"
//                 onClick={(e) => {
//                     e.stopPropagation();
//                     if (props.onRemove) props.onRemove(props.id);
//                 }}
//                 title="Remover comentário"
//             >
//                 Remover
//             </button>
//         </div>
//     );
// }
import "./style.css";

export default function PostPageCardComment(props) {
  return (
    <div
      className="post max-w-sm bg-zinc-950 border border-zinc-800 rounded-xl shadow-sm p-4 flex items-start justify-between gap-3"
      id={props.htmlId ? "individual" : undefined}
    >
      <div className="flex-1">
        <div className="text-zinc-300 texto leading-relaxed">
          {props.text}
        </div>
      </div>

      <button
        className="ml-2 px-3 py-1 text-sm font-semibold rounded-full border border-red-600 text-red-500 hover:bg-red-600 hover:text-white transition"
        onClick={(e) => {
          e.stopPropagation();
          if (props.onRemove) props.onRemove(props.id);
        }}
        title="Remover comentário"
      >
        Remover
      </button>
    </div>
  );
}
