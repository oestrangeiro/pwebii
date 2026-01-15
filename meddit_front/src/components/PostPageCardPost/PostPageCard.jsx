
import "./style.css";

export default function PostPageCard(props) {
  return (
    <div
      className="post max-w-sm bg-zinc-950 text-zinc-100 rounded-xl border border-zinc-800 shadow-md p-6"
      id={props.htmlId ? "individual" : undefined}
    >
      <h3 className="text-lg font-bold mb-2 text-orange-500">
        {props.title}
      </h3>

      <p className="text-zinc-300 leading-relaxed">
        {props.text}
      </p>
    </div>
  );
}
