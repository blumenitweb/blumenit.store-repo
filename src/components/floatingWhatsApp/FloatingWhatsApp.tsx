import React from "react";
import { useAppSelector } from "@redux/hooks";

const FloatingWhatsApp: React.FC = () => {
    const homeInfo = useAppSelector((state) => state.homeData.homeInfo);

    if (!homeInfo?.[0]?.whatsapp) return null;

    return (
        <>
            <link rel="stylesheet" type="text/css" href="../css/style.css" />
            <a
                href={homeInfo[0]?.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="floating-whatsapp"
            >
                <img
                    src="/assets/images/socialIcon/Group 3756.svg"
                    alt="WhatsApp"
                    className="floating-whatsapp-icon"
                />
            </a>
        </>
    );
};

export default FloatingWhatsApp;
