
import React, { useEffect } from "react";
import "../../css/style2.css";

export default function HotelInput({
    destinations = [],
    selectedDestinationIds = [],
    hotel = [],
    setHotel
}) {
    const selectedDestinations = destinations.filter(destination =>
        selectedDestinationIds.some(
            id => Number(id) === Number(destination.id)
        )
    );

    useEffect(() => {
        setHotel(prev => {
            const currentHotels = Array.isArray(prev) ? prev : [];
            const selectedIds = selectedDestinationIds.map(Number);

            let updatedHotels = currentHotels.filter(item =>
                selectedIds.includes(Number(item.destination_id))
            );

            selectedIds.forEach(id => {
                const exists = updatedHotels.some(
                    item => Number(item.destination_id) === id
                );

                if (!exists) {
                    updatedHotels.push({
                        destination_id: id,
                        name: "",
                        checkIn: "",
                        category: "",
                        checkOut: "",
                        roomType: ""
                    });
                }
            });

            return updatedHotels;
        });
    }, [selectedDestinationIds, setHotel]);

    const updateHotel = (index, field, value) => {
        setHotel(prev =>
            prev.map((item, i) =>
                i === index
                    ? { ...item, [field]: value }
                    : item
            )
        );
    };

    const addHotel = (destinationId) => {
        setHotel(prev => [
            ...prev,
            {
                destination_id: Number(destinationId),
                name: "",
                checkIn: "",
                category: "",
                checkOut: "",
                roomType: ""
            }
        ]);
    };

    const removeHotel = (index) => {
        setHotel(prev =>
            prev.filter((_, i) => i !== index)
        );
    };

    return (
        <div className="trv-hotel-form">

            <div className="trv-hotel-form-heading">
                <div>
                    <h6>Hotel Details</h6>
                    <p>Configure accommodation details for each destination.</p>
                </div>

                <span className="trv-hotel-count">
                    {hotel.length} Hotel(s)
                </span>
            </div>

            <div className="trv-hotel-form-list">

                {selectedDestinations.length > 0 ? (
                    selectedDestinations.map(destination => {

                        const destinationHotels = hotel
                            .map((item, index) => ({ ...item, index }))
                            .filter(
                                item =>
                                    Number(item.destination_id) ===
                                    Number(destination.id)
                            );

                        return (
                            <div
                                className="trv-hotel-destination"
                                key={destination.id}
                            >

                                <div className="trv-hotel-destination-heading">
                                    <div className="trv-hotel-destination-title">
                                        <span className="trv-hotel-location-icon">
                                            <i className="bi bi-geo-alt"></i>
                                        </span>

                                        <div>
                                            <h6>{destination.name}</h6>
                                            <span>
                                                {destinationHotels.length} accommodation(s)
                                            </span>
                                        </div>
                                    </div>

                                    <button
                                        type="button"
                                        className="trv-hotel-add-button"
                                        onClick={() =>
                                            addHotel(destination.id)
                                        }
                                    >
                                        <i className="bi bi-plus-lg"></i>
                                        Add Hotel
                                    </button>
                                </div>

                                <div className="trv-hotel-entries">

                                    {destinationHotels.map((item, hotelIndex) => (

                                        <div
                                            className="trv-hotel-entry"
                                            key={item.index}
                                        >

                                            <div className="trv-hotel-entry-heading">
                                                <div>
                                                    <span className="trv-hotel-entry-number">
                                                        Hotel {hotelIndex + 1}
                                                    </span>
                                                </div>

                                                {destinationHotels.length > 1 && (
                                                    <button
                                                        type="button"
                                                        className="trv-hotel-remove-button"
                                                        onClick={() =>
                                                            removeHotel(item.index)
                                                        }
                                                    >
                                                        <i className="bi bi-trash3"></i>
                                                        Remove
                                                    </button>
                                                )}
                                            </div>

                                            <div className="trv-hotel-fields">

                                                <div className="trv-form-group">
                                                    <label className="trv-form-label">
                                                        Hotel Name
                                                    </label>
                                                    <input
                                                        type="text"
                                                        className="trv-form-control"
                                                        placeholder="Enter hotel name"
                                                        value={item.name || ""}
                                                        onChange={e =>
                                                            updateHotel(
                                                                item.index,
                                                                "name",
                                                                e.target.value
                                                            )
                                                        }
                                                    />
                                                </div>

                                                <div className="trv-form-group">
                                                    <label className="trv-form-label">
                                                        Category
                                                    </label>
                                                    <input
                                                        type="text"
                                                        className="trv-form-control"
                                                        placeholder="e.g. 4 Star"
                                                        value={item.category || ""}
                                                        onChange={e =>
                                                            updateHotel(
                                                                item.index,
                                                                "category",
                                                                e.target.value
                                                            )
                                                        }
                                                    />
                                                </div>

                                                <div className="trv-form-group">
                                                    <label className="trv-form-label">
                                                        Room Type
                                                    </label>
                                                    <input
                                                        type="text"
                                                        className="trv-form-control"
                                                        placeholder="e.g. Deluxe Room"
                                                        value={item.roomType || ""}
                                                        onChange={e =>
                                                            updateHotel(
                                                                item.index,
                                                                "roomType",
                                                                e.target.value
                                                            )
                                                        }
                                                    />
                                                </div>

                                                <div className="trv-form-group">
                                                    <label className="trv-form-label">
                                                        Check-in
                                                    </label>
                                                    <input
                                                        type="text"
                                                        className="trv-form-control"
                                                        placeholder="Check-in time"
                                                        value={item.checkIn || ""}
                                                        onChange={e =>
                                                            updateHotel(
                                                                item.index,
                                                                "checkIn",
                                                                e.target.value
                                                            )
                                                        }
                                                    />
                                                </div>

                                                <div className="trv-form-group">
                                                    <label className="trv-form-label">
                                                        Check-out
                                                    </label>
                                                    <input
                                                        type="text"
                                                        className="trv-form-control"
                                                        placeholder="Check-out time"
                                                        value={item.checkOut || ""}
                                                        onChange={e =>
                                                            updateHotel(
                                                                item.index,
                                                                "checkOut",
                                                                e.target.value
                                                            )
                                                        }
                                                    />
                                                </div>

                                            </div>
                                        </div>
                                    ))}

                                </div>
                            </div>
                        );
                    })
                ) : (
                    <div className="trv-hotel-empty">
                        <i className="bi bi-building"></i>
                        <p>Please select at least one destination to add hotel details.</p>
                    </div>
                )}

            </div>
        </div>
    );
}
