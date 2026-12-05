import Navbar from '../Navbar/Navbar';
import "./SelectBroker.css";
import { useState, useEffect } from "react";
import FileUpload from "./FileUpload";
import ProcessIllustration from "./ProcessIllustration";
import Table from "../Onboarding/Table";
import Footer from '../LandingPage/Footer';

// `name` is sent to the API as the broker param, so keep it exactly as it was.
// `label` is only for display and screen readers.
const brokers = [
    { id: "groww", name: "groww", label: "Groww", logo: "/images/grow.png" },
    { id: "zerodha", name: "zerodha", label: "Zerodha", logo: "/images/Zerodha_logo.svg" },
    { id: "angleone", name: "angleone", label: "Angel One", logo: "/images/angleone_logo.png" }
];

const Chevron = ({ dir = "right" }) => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
        style={dir === "left" ? { transform: "rotate(180deg)" } : undefined}>
        <polyline points="9 6 15 12 9 18" />
    </svg>
);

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

    const picked = selectedBroker
        ? brokers.find((b) => b.id === selectedBroker.id)
        : null;

    return (
        <div className="select-broker-page">
            <title>Select Your Broker | Tradeye</title>
            <meta name="robots" content="noindex, follow" />
            <Navbar solidBackground={true} />
            <main className="select-broker-main">
                {trades.length === 0 && (
                    <div className="sb-shell">
                        {!picked ? (
                            <div className="sb-choose">
                                <div className="sb-choose-main">
                                    <h1 className="sb-title">Where do you trade?</h1>
                                    <p className="sb-lede">Your first 10 trades are free.</p>

                                    <div className="sb-list" role="list">
                                        {brokers.map((broker) => (
                                            <button
                                                key={broker.id}
                                                type="button"
                                                role="listitem"
                                                className="sb-broker"
                                                aria-label={broker.label}
                                                onClick={() => setSelectedBroker(broker)}
                                            >
                                                <span className="sb-logo">
                                                    <img
                                                        src={process.env.PUBLIC_URL + broker.logo}
                                                        alt={broker.label}
                                                    />
                                                </span>
                                                <span className="sb-go"><Chevron /></span>
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="sb-illus">
                                    <ProcessIllustration />
                                </div>
                            </div>
                        ) : (
                            <div className="sb-work">
                                <h1 className="sb-sr">Upload your trades from {picked.label}</h1>
                                <button type="button" className="sb-back" onClick={() => setSelectedBroker(null)}>
                                    <Chevron dir="left" /> Change broker
                                </button>
                                <FileUpload
                                    selected_broker={selectedBroker.name}
                                    onDataUpload={handleDataUpload}
                                />
                            </div>
                        )}
                    </div>
                )}

                {trades.length > 0 && <Table data={trades} />}
            </main>

            <Footer />
        </div>
    );
}