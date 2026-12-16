
import React from "react";
import "../../css/style2.css";

export default function TransportInput({ transport = [], setTransport }) {

    const addTransport = () => {
        setTransport(prev => [
            ...prev,
            {
                drop: false,
                type: "",
                pickup: false,
                airportTransfer: false
            }
        ]);
    };

    const updateTransport = (index, field, value) => {
        setTransport(prev =>
            prev.map((item, i) =>
                i === index
                    ? { ...item, [field]: value }
                    : item
            )
        );
    };

    const removeTransport = (index) => {
        setTransport(prev =>
            prev.filter((_, i) => i !== index)
        );
    };

    return (
        <div className="trv-transport-form">

            <div className="trv-transport-heading">
                <div>
                    <h6>Transport Details</h6>
                    <p>Specify the transportation arrangements included in this package.</p>
                </div>

                <span className="trv-transport-count">
                    {transport.length} Added
                </span>
            </div>

            <div className="trv-transport-list">

                {transport.length > 0 ? (
                    transport.map((item, index) => (
                        <div
                            className="trv-transport-entry"
                            key={index}
                        >

                            <div className="trv-transport-entry-heading">
                                <div className="trv-transport-title">
                                    <span className="trv-transport-number">
                                        {String(index + 1).padStart(2, "0")}
                                    </span>

                                    <div>
                                        <h6>Transport {index + 1}</h6>
                                        <span>Transportation option</span>
                                    </div>
                                </div>

                                <button
                                    type="button"
                                    className="trv-transport-remove"
                                    onClick={() => removeTransport(index)}
                                    aria-label={`Remove transport ${index + 1}`}
                                >
                                    <i className="bi bi-trash3"></i>
                                    Remove
                                </button>
                            </div>

                            <div className="trv-form-group">
                                <label className="trv-form-label">
                                    Transport Type
                                </label>

                                <input
                                    type="text"
                                    className="trv-form-control"
                                    placeholder="e.g. Luxury Tourist Coach"
                                    value={item.type || ""}
                                    onChange={e =>
                                        updateTransport(
                                            index,
                                            "type",
                                            e.target.value
                                        )
                                    }
                                />
                            </div>

                            <div className="trv-transport-options">
                                <span className="trv-transport-options-label">
                                    Available Services
                                </span>

                                <div className="trv-transport-checkboxes">

                                    <label className="trv-transport-checkbox">
                                        <input
                                            type="checkbox"
                                            checked={!!item.pickup}
                                            onChange={e =>
                                                updateTransport(
                                                    index,
                                                    "pickup",
                                                    e.target.checked
                                                )
                                            }
                                        />
                                        <span className="trv-transport-checkmark">
                                            <i className="bi bi-check"></i>
                                        </span>
                                        <span>Pickup</span>
                                    </label>

                                    <label className="trv-transport-checkbox">
                                        <input
                                            type="checkbox"
                                            checked={!!item.drop}
                                            onChange={e =>
                                                updateTransport(
                                                    index,
                                                    "drop",
                                                    e.target.checked
                                                )
                                            }
                                        />
                                        <span className="trv-transport-checkmark">
                                            <i className="bi bi-check"></i>
                                        </span>
                                        <span>Drop</span>
                                    </label>

                                    <label className="trv-transport-checkbox">
                                        <input
                                            type="checkbox"
                                            checked={!!item.airportTransfer}
                                            onChange={e =>
                                                updateTransport(
                                                    index,
                                                    "airportTransfer",
                                                    e.target.checked
                                                )
                                            }
                                        />
                                        <span className="trv-transport-checkmark">
                                            <i className="bi bi-check"></i>
                                        </span>
                                        <span>Airport Transfer</span>
                                    </label>

                                </div>
                            </div>

                        </div>
                    ))
                ) : (
                    <div className="trv-transport-empty">
                        <i className="bi bi-bus-front"></i>
                        <p>No transport options added yet.</p>
                        <span>Add a transport option to specify the services included.</span>
                    </div>
                )}

            </div>

            <button
                type="button"
                className="trv-transport-add"
                onClick={addTransport}
            >
                <i className="bi bi-plus-lg"></i>
                Add Transport
            </button>

        </div>
    );
}
