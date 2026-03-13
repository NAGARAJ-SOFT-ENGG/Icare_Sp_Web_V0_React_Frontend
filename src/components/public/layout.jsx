// components/Layout.jsx
import React from "react";
import { Sidebar, Header } from "@components";

export const Layout = ({ children }) => {
    return (
        <div className="flex flex-col md:flex-row md:h-screen bg-primaryLight overflow-hidden">
            <Sidebar />
            <div className="flex-1 flex flex-col mt-4 p-4">
                <Header />
                <main className="flex-1 overflow-y-auto p-2 sm:p-4 scroll-hide">
                    {children}
                </main>
            </div>
        </div>
    );
};
