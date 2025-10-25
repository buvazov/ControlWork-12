import type {JSX} from "react";
import {useAppSelector} from "../../app/hooks.ts";
import {Navigate} from "react-router-dom";

interface Props {
    children: JSX.Element;
}

const ProtectedRoute = ({ children }: Props) => {
    const user = useAppSelector((state) => state.users.user);

    if (!user) {
        return <Navigate to="/login" replace/>;
    }

    return children;
};

export default ProtectedRoute;