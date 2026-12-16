
import React from "react";
import "../../css/style2.css";

export default function ItineraryInput({
    days = 0,
    items = [],
    setItems
}) {
    const updateItem = (index, field, value) => {
        setItems(prev =>
            (prev || []).map((item, i) =>
                i === index
                    ? { ...item, [field]: value }
                    : item
            )
        );
    };

    const dayCount = Math.max(0, Number(days) || 0);

    return (
        <div className="trv-itinerary-form">

            <div className="trv-itinerary-form-heading">
                <div>
                    <h6>Daily Itinerary</h6>
                    <p>Plan the activities and experiences for each day.</p>
                </div>

                <span className="trv-itinerary-day-count">
                    {dayCount} Days
                </span>
            </div>

            <div className="trv-itinerary-form-list">

                {dayCount > 0 ? (
                    Array.from({ length: dayCount }, (_, index) => {
                        const item = items[index] || {
                            day: index + 1,
                            title: "",
                            description: ""
                        };

                        return (
                            <div
                                className="trv-itinerary-day"
                                key={index}
                            >
                                <div className="trv-itinerary-day-heading">
                                    <span className="trv-itinerary-day-number">
                                        {String(index + 1).padStart(2, "0")}
                                    </span>

                                    <div>
                                        <h6>Day {index + 1}</h6>
                                        <span>Daily activities and schedule</span>
                                    </div>
                                </div>

                                <div className="trv-itinerary-day-fields">

                                    <div className="trv-form-group">
                                        <label className="trv-form-label">
                                            Day Title
                                        </label>

                                        <input
                                            type="text"
                                            className="trv-form-control"
                                            placeholder={`Enter Day ${index + 1} title`}
                                            value={item.title || ""}
                                            onChange={(e) =>
                                                updateItem(
                                                    index,
                                                    "title",
                                                    e.target.value
                                                )
                                            }
                                        />
                                    </div>

                                    <div className="trv-form-group">
                                        <label className="trv-form-label">
                                            Description
                                        </label>

                                        <textarea
                                            className="trv-form-control trv-itinerary-description"
                                            rows="3"
                                            placeholder={`Describe the activities for Day ${index + 1}`}
                                            value={item.description || ""}
                                            onChange={(e) =>
                                                updateItem(
                                                    index,
                                                    "description",
                                                    e.target.value
                                                )
                                            }
                                        />
                                    </div>

                                </div>
                            </div>
                        );
                    })
                ) : (
                    <div className="trv-itinerary-no-days">
                        Enter the number of package days to create the itinerary.
                    </div>
                )}

            </div>
        </div>
    );
}
