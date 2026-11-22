
import Navbar from '../Navbar/Navbar';
import "./SelectBroker.css";
import { useState, useEffect } from "react";
import FileUpload from "./FileUpload";
import Table from "../Onboarding/Table";
import Footer from '../LandingPage/Footer';

export default function SelectBroker() {
    const [selectedBroker, setSelectedBroker] = useState(null);
    const [trades, setTrades] = useState([]);

    const handleDataUpload = (data) => {
        setTrades(data.trades);
        setSelectedBroker(null);
    };

    useEffect(() => {
        const handleEsc = (e) => {
            if (e.key === "Escape") {
                setSelectedBroker(null);
            }
        };

        window.addEventListener("keydown", handleEsc);
        return () => window.removeEventListener("keydown", handleEsc);
    }, []);

    const brokers = [
        { id: "groww", name: "groww", logo: "/images/grow.png" },
        { id: "zerodha", name: "zerodha", logo: "/images/Zerodha_logo.svg" },
        { id: "angleone", name: "angleone", logo: "/images/angleone_logo.png" }
    ];

    return (

        <div className="select-broker-page">
            <title>Select Your Broker | Tradeye</title>
            <meta name="robots" content="noindex, follow" />
            <Navbar solidBackground={true} />
            <main className="select-broker-main">
                {trades.length === 0 && (
                    <div className="broker-wrapper">
                        <h1 className="broker-title">Select your Broker</h1>

                        <div className="broker-grid">
                            {brokers.map((broker) => (
                                <div
                                    key={broker.id}
                                    className="broker-card"
                                    onClick={() => setSelectedBroker(broker)}
                                >
                                    <img
                                        src={process.env.PUBLIC_URL + broker.logo}
                                        alt={broker.name}
                                        width={300}
                                        height={300}
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {selectedBroker && (
                    <div
                        className="modal-overlay"
                        onClick={() => setSelectedBroker(null)}
                    >
                        <div
                            className="modal-content"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button
                                className="modal-close"
                                onClick={() => setSelectedBroker(null)}
                            >
                                ❌
                            </button>

                            <h2>Upload trades for {selectedBroker.name}</h2>

                            <FileUpload
                                selected_broker={selectedBroker.name}
                                onDataUpload={handleDataUpload}
                            />
                        </div>
                    </div>
                )}

                {trades.length > 0 && <Table data={trades} />}
            </main>

            <Footer />
        </div>
    );
}
