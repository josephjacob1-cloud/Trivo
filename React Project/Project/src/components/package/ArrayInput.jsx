
import React, { useState } from "react";
import "../../css/style2.css";

export default function ArrayInput({
    label,
    items = [],
    setItems,
    placeholder = "Enter an item..."
}) {
    const [input, setInput] = useState("");

    const handleAdd = () => {
        const value = input.trim();

        if (!value) return;

        const exists = (items || []).some(
            item =>
                item.toLowerCase() === value.toLowerCase()
        );

        if (exists) {
            alert("This item already exists");
            return;
        }

        setItems(prev => [...(prev || []), value]);
        setInput("");
    };

    const handleRemove = (index) => {
        setItems(prev =>
            (prev || []).filter((_, i) => i !== index)
        );
    };

    return (
        <div className="trv-array-input">

            <div className="trv-array-heading">
                <label className="trv-form-label">
                    {label}
                </label>

                <span className="trv-array-count">
                    {items.length} added
                </span>
            </div>

            <div className="trv-array-entry">
                <input
                    type="text"
                    className="trv-form-control"
                    placeholder={placeholder}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === "Enter") {
                            e.preventDefault();
                            handleAdd();
                        }
                    }}
                />

                <button
                    type="button"
                    className="trv-array-add"
                    onClick={handleAdd}
                    disabled={!input.trim()}
                >
                    <i className="bi bi-plus-lg"></i>
                    Add
                </button>
            </div>

            <div className="trv-array-items">
                {items.length > 0 ? (
                    items.map((item, index) => (
                        <span
                            key={`${item}-${index}`}
                            className="trv-array-tag"
                        >
                            <span>{item}</span>

                            <button
                                type="button"
                                onClick={() => handleRemove(index)}
                                aria-label={`Remove ${item}`}
                                title={`Remove ${item}`}
                            >
                                <i className="bi bi-x"></i>
                            </button>
                        </span>
                    ))
                ) : (
                    <p className="trv-array-empty">
                        No items added yet.
                    </p>
                )}
            </div>

        </div>
    );
}
