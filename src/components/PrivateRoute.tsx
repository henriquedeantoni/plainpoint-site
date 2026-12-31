import { useAppSelector } from "../store/hooks";
import {Navigate, Outlet, useLocation} from 'react-router-dom';

const PrivateRoute = ({ publicPage = false, adminOnly = false }) => {
    const{ user } = useAppSelector((state) => state.auth);
    const isAdmin = user && user?.roles?.includes("ADMIN_ROLE");
    const isManager = user && user?.roles?.includes("MANAGER_ROLE");
    const location = useLocation();
    
    if(publicPage) {
        return user ? <Navigate to="/" /> : <Outlet />
    }
    
    if (adminOnly) {
        if (isManager && !isAdmin) {
            const managerAllowedPaths = ["/admin/points", "/admin/shifts"];
            const managerAllowed = managerAllowedPaths.some(path => 
                location.pathname.startsWith(path)
            );
            if (!managerAllowed) {
                return <Navigate to="/" replace />
            }
        }
    }

    if(!isAdmin && !isManager){
        return <Navigate to='/' />
    }

    return user ? <Outlet /> : <Navigate to="/login" />;
}

export default PrivateRoute