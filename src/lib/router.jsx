
import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import User from "../pages/user/User";
import UserAdd from "../pages/user/UserAdd";
import UserUpdate from "../pages/user/UserUpdate";
import Question from "../pages/question/Question";
import QuestionAdd from "../pages/question/QuestionAdd";

const router = createBrowserRouter([
    {
        path: '',
        element: <App />
    },
    {
        path: 'users',
        element: <User />
    },
    {
        path: 'useradd',
        element: <UserAdd />
    },
     {
        path: 'userupdate/:id',
        element: <UserUpdate />
    },
     {
        path: 'questions',
        element: <Question />
    },
    {
        path: 'questionadd',
        element: <QuestionAdd />
    },
]);

export default router;