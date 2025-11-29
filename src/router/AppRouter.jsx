import {BrowserRouter, Routes, Route} from "react-router-dom";
import NotFoundPage from "@/pages/NotFoundPage.jsx";
import LinksPage from "@/features/links/LinksPage.jsx";
import DashboardPage from "@/pages/DashboardPage.jsx";
import LoginPage from "@/features/auth/LoginPage.jsx";
import UsersPage from "@/features/users/UsersPage.jsx";
import DocumentsPage from "@/features/documents/DocumentsPage.jsx";
import ClientsPage from "@/features/clients/ClientsPage.jsx";
import AuthLayout from "@/layouts/AuthLayout.jsx";
import DashboardLayout from "@/layouts/DashboardLayout.jsx";
import RequireAuth from "@/features/auth/RequireAuth.jsx";
import RequireRole from "@/features/auth/RequireRole.jsx";

export default function AppRouter() {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<RequireAuth/>}>
                    <Route element={<DashboardLayout/>}>
                        <Route path="/" element={<DashboardPage/>}/> {/*DashboardPage*/}

                        <Route element={<RequireRole allowedRoles={['admin']}/>}>
                            <Route path="/users" element={<UsersPage/>}/> {/*UsersPage*/}
                        </Route>

                        <Route element={<RequireRole allowedRoles={['admin', 'manager']}/>}>
                            <Route path="/clients" element={<ClientsPage/>}/> {/*ClientsPage*/}
                        </Route>

                        <Route element={<RequireRole allowedRoles={['admin', 'manager', 'employee']}/>}>
                            <Route path="/documents" element={<DocumentsPage/>}/> {/*DocumentsPage*/}
                        </Route>

                        <Route element={<RequireRole allowedRoles={['admin', 'manager']}/>}>
                            <Route path="/links" element={<LinksPage/>}/> {/*LinksPage*/}
                        </Route>

                        <Route path="*" element={<NotFoundPage/>}/> {/*NotFoundPage*/}
                    </Route>
                </Route>

                {/*Роут логина*/}
                <Route element={<AuthLayout/>}>
                    <Route path="/login" element={<LoginPage/>} />  {/*LoginPage*/}
                </Route>
            </Routes>
        </BrowserRouter>
    )
}