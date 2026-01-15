
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../../services/api";
import PostPageCard from "../../components/PostPageCardPost/PostPageCard";
import CommentForm from "../../components/CommentForm/CommentForm";

export default function PostPage() {
    const { id } = useParams();
    const [post, setPost] = useState(null);
    const [comments, setComments] = useState([]);

    useEffect(() => {
        if (!id) return;
        (async () => {
            try {
                const postRes = await api.get(`/posts/${id}`);
                const commentsRes = await api.get(`/comments/${id}`);
                setPost(postRes.data);
                setComments(commentsRes.data || []);
            } catch (e) {
                console.error(e);
            }
        })();
    }, [id]);

    async function handleAddComment(text) {
        try {
            await api.post("/comments", { text, postID: id });
            const res = await api.get(`/comments/${id}`);
            setComments(res.data || []);
        } catch (e) {
            console.error(e);
        }
    }

    return (
        <div className="w-full min-h-screen bg-zinc-950 text-zinc-100 flex justify-center px-6 py-10">
            <div className="w-full max-w-6xl flex gap-6">

                {/* POST */}
                <div className="w-2/3">
                    <PostPageCard
                        title={post?.title}
                        text={post?.text}
                        htmlId
                    />
                </div>

                {/* SIDEBAR COMENTÁRIOS */}
                <aside className="w-1/3 bg-zinc-900 border border-zinc-800 rounded-xl p-4 flex flex-col">
                    
                    <h3 className="text-lg font-bold text-orange-500 mb-4">
                        Comentários
                    </h3>

                    {/* Lista */}
                    <div className="flex flex-col gap-3 mb-4 max-h-[55vh] overflow-y-auto pr-1">
                        {comments.length === 0 && (
                            <p className="text-sm text-zinc-500">
                                Nenhum comentário ainda.
                            </p>
                        )}

                        {comments.map((comment) => (
                            <div
                                key={comment._id || comment.id}
                                className="bg-zinc-950 border border-zinc-800 rounded-lg p-3 text-sm text-zinc-300"
                            >
                                {comment.text}
                            </div>
                        ))}
                    </div>

                    {/* Form */}
                    <CommentForm onSubmit={handleAddComment} />
                </aside>
            </div>
        </div>
    );
}
