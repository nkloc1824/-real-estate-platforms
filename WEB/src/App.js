import {
    BrowserRouter,
    Routes,
    Route,
    Navigate,
} from "react-router-dom";

import "./scss/app.scss";

import { Index } from "./pages/index/Index";
import { Login } from "./pages/auth/Login";
import { Register } from "./pages/auth/Register";
import { Post } from "./pages/post/Post";
import { PostEdit } from "./pages/post/PostEdit";
import { DetailPost } from "./pages/index/DetailPost";
import { Message } from "./pages/message/Message";

import { MainLayout } from "./layout/MainLayout";
import { AuthLayout } from "./layout/AuthLayout";

import AIValuation from "./pages/AIValuation";
import MarketReport from "./pages/MarketReport";

import ChatBot from "./pages/ChatBot";

function App() {

    // CHECK LOGIN

    const user =
        localStorage.getItem("token");

    return (

        <BrowserRouter>

            <div className="App">

                {/* CHATBOT */}

                {
                    user &&
                    <ChatBot />
                }

                {/* ROUTES */}

                <Routes>

                    {/* MAIN LAYOUT */}

                    <Route
                        path="/"
                        element={<MainLayout />}
                    >

                        <Route
                            path="home"
                            element={<Index />}
                        />

                        <Route
                            path="home/:id"
                            element={<DetailPost />}
                        />

                        <Route
                            path="post"
                            element={<Post />}
                        />

                        <Route
                            path="post/edit/:id"
                            element={<PostEdit />}
                        />

                        <Route
                            path="message"
                            element={<Message />}
                        />

                        <Route
                            path="market-report"
                            element={<MarketReport />}
                        />

                        <Route
                            path="valuation"
                            element={<AIValuation />}
                        />

                        <Route
                            path="*"
                            element={
                                <Navigate to={"/home"} />
                            }
                        />

                    </Route>

                    {/* AUTH */}

                    <Route
                        path="/auth"
                        element={<AuthLayout />}
                    >

                        <Route
                            path="login"
                            element={<Login />}
                        />

                        <Route
                            path="register"
                            element={<Register />}
                        />

                    </Route>

                </Routes>

            </div>

        </BrowserRouter>
    );
}

export default App;