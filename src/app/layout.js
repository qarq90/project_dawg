import {Inter} from "next/font/google";
import "./globals.css";
import IsSidebarRequired from "@/components/ui/isSidebarRequired";

const inter = Inter({subsets: ["latin"]});

export const metadata = {
    title: "DAWG",
    description: "Discover games and keep track of the ones you want, like and own.",
};

export default function RootLayout({children}) {
    return (
        <html lang="en">
        <body className={inter.className}>
        <IsSidebarRequired>
            {children}
        </IsSidebarRequired>
        </body>
        </html>
    );
}
