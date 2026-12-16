
export default function Itinerary({ itinerary = [], inclusions = [], exclusions = [] }) {
    return (
        <section className="trv-itinerary-section">
            <div className="trv-itinerary-layout">

                {/* Itinerary */}
                <div className="trv-itinerary-main">
                    <div className="trv-itinerary-heading">
                        <span className="trv-section-eyebrow">YOUR JOURNEY</span>
                        <h3>Itinerary <span>({itinerary.length} Days)</span></h3>
                    </div>

                    <div className="trv-itinerary-timeline">
                        {itinerary.map((day, i) => (
                            <div className="trv-itinerary-day" key={day.day ?? i}>
                                <div className="trv-day-marker">
                                    <span>Day</span>
                                    <strong>{day.day}</strong>
                                </div>

                                <div className="trv-day-content">
                                    <h5>{day.title}</h5>
                                    <p>{day.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Inclusions and Exclusions */}
                <div className="trv-itinerary-extras">

                    <div className="trv-inclusion-section">
                        <h4>
                            <i className="bi bi-check-circle-fill"></i>
                            Inclusions
                        </h4>

                        {inclusions.map((inc, i) => (
                            <div className="trv-inclusion-item" key={i}>
                                <i className="bi bi-check-circle-fill"></i>
                                <span>{inc}</span>
                            </div>
                        ))}
                    </div>

                    <div className="trv-exclusion-section">
                        <h4>
                            <i className="bi bi-x-circle-fill"></i>
                            Exclusions
                        </h4>

                        {exclusions.map((item, i) => (
                            <div className="trv-exclusion-item" key={i}>
                                <i className="bi bi-x-circle-fill"></i>
                                <span>{item}</span>
                            </div>
                        ))}
                    </div>

                </div>
            </div>
        </section>
    );
}
