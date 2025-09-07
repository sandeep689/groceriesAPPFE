"use client";
import { Footer } from "antd/es/layout/layout";
import { useRouter } from "next/navigation";

export const FooterPage = () => {
    const router = useRouter();
    const redirectToAboutUs = () => {
        router.push("/about-us");
      };
    return(
        <Footer style={{
            position: "fixed",
            bottom: 0,
            width: "100%",
            textAlign: "center",
            background: "#f0f2f5", // light gray background
            padding: "12px 0",
            borderTop: "1px solid #e8e8e8",
          }}  onClick={redirectToAboutUs}>
        About Us
      </Footer>
    )

};
