import { memo } from "react";
import { Header } from "../../components/Header";
import { EditPost } from "./components/EditPost";

export const PostEdit = memo(() => {
    return (
        <div className="post">
            <Header />
            <EditPost />
        </div>
    );
});
