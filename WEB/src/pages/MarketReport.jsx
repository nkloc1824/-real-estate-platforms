import React from "react";
import { Header } from "../components/Header";

function MarketReport() {

    return (

        <div
            style={{
                width: "100%",
                minHeight: "100vh",
                background: "#f5f7fa"
            }}
        >

            <Header />

            <div
                style={{
                    padding: "20px"
                }}
            >

                <iframe
                    title="Market Report"
                    width="100%"
                    height="900"

                    src="https://app.powerbi.com/reportEmbed?reportId=f9156f8d-559c-4ab3-8977-52ece8ed6bb4&autoAuth=true&ctid=fc0bdaaf-292e-45cc-b51f-872867f9c981"

                    frameBorder="0"
                    allowFullScreen={true}

                    style={{
                        border: "none",
                        borderRadius: "12px",
                        background: "white"
                    }}
                />

            </div>

        </div>
    );
}

export default MarketReport;