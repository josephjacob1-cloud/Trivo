
import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import UserContext from "../UserContext";
import ArrayInput from "./ArrayInput";
import ItineraryInput from "./ItineraryInput";
import HotelInput from "./HotelInput";
import TransportInput from "./TransportInput";

import { getAllDestinations } from "../../api/destinationApi";
import { addPackage, updatePackage } from "../../api/packageApi";
import { BASE_URL } from "../../api/api";

import "../../css/style2.css";

export default function PackageCreate() {
  const userData = useContext(UserContext);
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [days, setDays] = useState(0);
  const [price, setPrice] = useState(0);
  const [description, setDescription] = useState("");

  const [coverImage, setCoverImage] = useState(null);
  const [previewImage, setPreviewImage] = useState("");

  const [highlights, setHighlights] = useState([
    "Eiffel Tower visit",
    "Louvre Museum tour"
  ]);
  const [itinerary, setItinerary] = useState([]);
  const [inclusions, setInclusions] = useState([
    "Breakfast",
    "Hotel accommodation"
  ]);
  const [exclusions, setExclusions] = useState([
    "Travel Insurance",
    "Airfare",
    "Personal expenses"
  ]);
  const [hotel, setHotel] = useState([]);
  const [transport, setTransport] = useState([
    {
      drop: true,
      type: "Luxury Tourist Coach & Vistadome Train",
      pickup: true,
      airportTransfer: true
    }
  ]);
  const [languages, setLanguages] = useState(["English"]);

  const [reportingTime, setReportingTime] = useState("");
  const [meetingPoint, setMeetingPoint] = useState("");
  const [tourType, setTourType] = useState("Friends & Family");
  const [maxGuests, setMaxGuests] = useState(30);
  const [minimumAge, setMinimumAge] = useState(1);
  const [cancellationPolicy, setCancellationPolicy] = useState("");

  const [destinations, setDestinations] = useState([]);
  const [selectedDestinationIds, setSelectedDestinationIds] = useState([]);
  const [searchDestination, setSearchDestination] = useState("");

  const [mode, setMode] = useState("add");
  const [packid, setPackid] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const filteredDestinations = destinations.filter((item) =>
    item.name?.toLowerCase().includes(searchDestination.toLowerCase())
  );

  const normalizeArray = (value) => {
    if (Array.isArray(value)) return value;

    if (typeof value === "string") {
      try {
        const parsed = JSON.parse(value);
        return Array.isArray(parsed) ? parsed : [];
      } catch {
        return [];
      }
    }

    return [];
  };

  const handleDestinationChange = (id) => {
    setSelectedDestinationIds((previous) => {
      const normalizedId = Number(id);

      return previous.some((item) => Number(item) === normalizedId)
        ? previous.filter((item) => Number(item) !== normalizedId)
        : [...previous, normalizedId];
    });
  };

  const loadExistingPackToEdit = (pack) => {
    const destinationIds = normalizeArray(pack.destination_ids).map(Number);

    const hotelData = normalizeArray(pack.hotel).map((item) => ({
      ...item,
      destination_id:
        item.destination_id ??
        (destinationIds.length === 1 ? destinationIds[0] : null)
    }));

    setPackid(pack.id);
    setName(pack.name || "");
    setCategory(pack.category || "");
    setDays(Number(pack.days) || 0);
    setPrice(pack.price?.original ?? pack.price ?? 0);
    setDescription(pack.description || "");

    setSelectedDestinationIds(destinationIds);
    setHighlights(normalizeArray(pack.highlights));
    setItinerary(normalizeArray(pack.itinerary));
    setInclusions(normalizeArray(pack.inclusions));
    setExclusions(normalizeArray(pack.exclusions));
    setHotel(hotelData);
    setTransport(normalizeArray(pack.transport));
    setLanguages(normalizeArray(pack.languages));

    setReportingTime(pack.reportingTime || "");
    setMeetingPoint(pack.meetingPoint || "");
    setTourType(pack.tourType || "Friends & Family");
    setMaxGuests(pack.maxGuests ?? 30);
    setMinimumAge(pack.minimumAge ?? 1);
    setCancellationPolicy(pack.cancellationPolicy || "");

    setPreviewImage(
      pack.coverImage
        ? `${BASE_URL.replace(/\/+$/, "")}/${pack.coverImage.replace(/^\/+/, "")}`
        : ""
    );

    setCoverImage(null);
    setMode("edit");
  };

  const getDestinations = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getAllDestinations();
      setDestinations(Array.isArray(data) ? data : []);

      if (userData.selectedPackage) {
        loadExistingPackToEdit(userData.selectedPackage);
      } else {
        setMode("add");
      }
    } catch (err) {
      console.error("Unable to load destinations:", err);
      setError("Unable to load destinations. Please refresh the page.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getDestinations();

    return () => {
      userData.setSelectedPackage(null);
    };
  }, []);

  useEffect(() => {
    setItinerary((previous) =>
      Array.from(
        { length: Math.max(0, Number(days) || 0) },
        (_, index) =>
          previous[index] || {
            day: index + 1,
            title: "",
            description: ""
          }
      )
    );
  }, [days]);

  useEffect(() => {
    return () => {
      if (previewImage.startsWith("blob:")) {
        URL.revokeObjectURL(previewImage);
      }
    };
  }, [previewImage]);

  const validateForm = (submitMode) => {
    if (!name.trim()) return "Please enter package name.";
    if (!category) return "Please select package category.";
    if (!days || Number(days) < 1) return "Please enter valid number of days.";
    if (!price || Number(price) <= 0) return "Please enter valid package price.";
    if (selectedDestinationIds.length === 0) return "Please select at least one destination.";
    if (!description.trim()) return "Please enter package description.";

    if (submitMode === "add" && !coverImage && !previewImage) {
      return "Please select package cover image.";
    }

    if (!highlights.length || highlights.some((item) => !String(item).trim())) {
      return "Please add valid package highlights.";
    }

    if (itinerary.some((item) => !item.title?.trim() || !item.description?.trim())) {
      return "Please complete all itinerary details.";
    }

    if (
      hotel.some(
        (item) =>
          !item.name?.trim() ||
          !item.category?.trim() ||
          !item.roomType?.trim() ||
          !item.checkIn?.trim() ||
          !item.checkOut?.trim()
      )
    ) {
      return "Please complete all hotel details.";
    }

    if (transport.some((item) => !item.type?.trim())) {
      return "Please enter transport type.";
    }

    if (!reportingTime) return "Please set reporting time.";
    if (!meetingPoint.trim()) return "Please enter meeting point.";
    if (!tourType) return "Please select tour type.";
    if (!maxGuests || Number(maxGuests) < 1) return "Please enter valid maximum guests.";
    if (minimumAge === "" || Number(minimumAge) < 0) return "Minimum age cannot be negative.";
    if (!cancellationPolicy.trim()) return "Please enter cancellation policy.";

    return "";
  };

  const handleAddPackage = async (submitMode = mode) => {
    if (saving) return;

    const validationError = validateForm(submitMode);

    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      setSaving(true);
      setError("");

      const formData = new FormData();

      formData.append("name", name.trim());
      formData.append("days", Number(days));
      formData.append("category", category);
      formData.append("price", Number(price));
      formData.append("description", description.trim());

      formData.append("destination_ids", selectedDestinationIds.join(","));
      formData.append("highlights", JSON.stringify(highlights));
      formData.append("inclusions", JSON.stringify(inclusions));
      formData.append("exclusions", JSON.stringify(exclusions));
      formData.append("languages", JSON.stringify(languages));

      let imageFile = coverImage;

      // Save As New: reuse the existing package image.
      if (
        !(imageFile instanceof File) &&
        submitMode === "add" &&
        previewImage
      ) {
        const response = await fetch(previewImage);

        if (!response.ok) {
          throw new Error("Unable to load existing package image.");
        }

        const blob = await response.blob();

        imageFile = new File(
          [blob],
          "package-cover.jpg",
          { type: blob.type || "image/jpeg" }
        );
      }

      if (imageFile instanceof File) {
        formData.append("image", imageFile);
      }

      formData.append("itinerary", JSON.stringify(itinerary));
      formData.append("hotel", JSON.stringify(hotel));
      formData.append("transport", JSON.stringify(transport));
      formData.append("reportingTime", reportingTime || "");
      formData.append("meetingPoint", meetingPoint);
      formData.append("tourType", tourType);
      formData.append("maxGuests", Number(maxGuests));
      formData.append("minimumAge", Number(minimumAge));
      formData.append("cancellationPolicy", cancellationPolicy.trim());

      if (submitMode === "edit") {
        await updatePackage(packid, formData);
      } else {
        await addPackage(formData);
      }

      window.alert(
        `Package ${submitMode === "edit" ? "updated" : "added"} successfully.`
      );

      navigate("/package/add/packagelist");
    } catch (err) {
      console.error("Package save failed:", err);
      setError(
        err.message || "Unable to save package. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleImageChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (previewImage.startsWith("blob:")) {
      URL.revokeObjectURL(previewImage);
    }

    setCoverImage(file);
    setPreviewImage(URL.createObjectURL(file));
  };

  const handleRemoveImage = () => {
    if (previewImage.startsWith("blob:")) {
      URL.revokeObjectURL(previewImage);
    }

    setCoverImage(null);
    setPreviewImage("");
  };

  const handleSaveAsNew = () => {
    handleAddPackage("add");
  };

  return (
    <div className="trv-package-form">

      <div className="trv-package-form-heading">
        <div>
          <span className="trv-package-form-eyebrow">
            PACKAGE DETAILS
          </span>
          <h3>{mode === "edit" ? "Update Package" : "Create New Package"}</h3>
          <p>
            Add the package information, destinations, itinerary and travel arrangements.
          </p>
        </div>
      </div>

      {error && (
        <div className="trv-package-form-error">
          <i className="bi bi-exclamation-circle"></i>
          <span>{error}</span>
          <button type="button" onClick={() => setError("")}>
            <i className="bi bi-x-lg"></i>
          </button>
        </div>
      )}

      {loading ? (
        <div className="trv-package-form-loading">
          <div className="trv-package-form-spinner"></div>
          <p>Loading package information...</p>
        </div>
      ) : (
        <>
          <div className="trv-package-form-grid">

            {/* LEFT COLUMN */}
            <div className="trv-package-form-column">

              <section className="trv-package-section">
                <div className="trv-package-section-heading">
                  <span className="trv-package-section-icon">
                    <i className="bi bi-info-circle"></i>
                  </span>
                  <div>
                    <h4>Basic Information</h4>
                    <p>Enter the main details of your tour package.</p>
                  </div>
                </div>

                <div className="trv-form-field">
                  <label>Package Name <span>*</span></label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Paris Explorer"
                  />
                </div>

                <div className="trv-form-field">
                  <label>Package Category <span>*</span></label>

                  <div className="trv-category-options">
                    {["International", "Domestic"].map((item) => (
                      <label
                        key={item}
                        className={`trv-category-option ${category === item ? "selected" : ""}`}
                      >
                        <input
                          type="radio"
                          name="category"
                          value={item}
                          checked={category === item}
                          onChange={(e) => setCategory(e.target.value)}
                        />
                        <i className={`bi ${item === "International" ? "bi-globe2" : "bi-geo-alt"}`}></i>
                        {item}
                      </label>
                    ))}
                  </div>
                </div>

                <div className="trv-form-two-columns">
                  <div className="trv-form-field">
                    <label>Duration (Days) <span>*</span></label>
                    <input
                      type="number"
                      min="1"
                      value={days}
                      onChange={(e) => setDays(e.target.value)}
                      placeholder="Number of days"
                    />
                  </div>

                  <div className="trv-form-field">
                    <label>Package Price <span>*</span></label>
                    <input
                      type="number"
                      min="1"
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      placeholder="Enter price"
                    />
                  </div>
                </div>

                <div className="trv-form-field">
                  <label>Package Cover Image <span>*</span></label>

                  <label className="trv-image-upload">
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={handleImageChange}
                    />
                    <i className="bi bi-cloud-arrow-up"></i>
                    <strong>Choose a cover image</strong>
                    <small>JPG, PNG or WebP</small>
                  </label>

                  {previewImage && (
                    <div className="trv-image-preview">
                      <img src={previewImage} alt="Package cover preview" />
                      <button
                        type="button"
                        onClick={handleRemoveImage}
                        title="Remove image"
                      >
                        <i className="bi bi-trash"></i>
                        Remove
                      </button>
                    </div>
                  )}
                </div>
              </section>

              <section className="trv-package-section">
                <div className="trv-package-section-heading">
                  <span className="trv-package-section-icon">
                    <i className="bi bi-geo-alt"></i>
                  </span>
                  <div>
                    <h4>Destinations</h4>
                    <p>Select the destinations included in this package.</p>
                  </div>
                </div>

                <div className="trv-form-field">
                  <label>Search Destinations</label>
                  <div className="trv-destination-search">
                    <i className="bi bi-search"></i>
                    <input
                      type="text"
                      value={searchDestination}
                      onChange={(e) => setSearchDestination(e.target.value)}
                      placeholder="Search by destination name..."
                    />
                  </div>
                </div>

                <div className="trv-destination-picker-list">
                  {filteredDestinations.map((item) => (
                    <label className="trv-destination-option" key={item.id}>
                      <input
                        type="checkbox"
                        checked={selectedDestinationIds.some(
                          (id) => Number(id) === Number(item.id)
                        )}
                        onChange={() => handleDestinationChange(item.id)}
                      />
                      <span>{item.name}</span>
                      <small>{item.country || ""}</small>
                    </label>
                  ))}

                  {filteredDestinations.length === 0 && (
                    <p className="trv-no-destinations">
                      No destinations found.
                    </p>
                  )}
                </div>

                <div className="trv-selected-destinations">
                  <i className="bi bi-check-circle"></i>
                  {selectedDestinationIds.length} destination(s) selected
                </div>
              </section>

              <section className="trv-package-section">
                <div className="trv-package-section-heading">
                  <span className="trv-package-section-icon">
                    <i className="bi bi-card-text"></i>
                  </span>
                  <div>
                    <h4>Package Description</h4>
                    <p>Describe what customers can expect from this tour.</p>
                  </div>
                </div>

                <div className="trv-form-field">
                  <label>Description <span>*</span></label>
                  <textarea
                    rows="6"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Write a detailed package description..."
                  />
                </div>
              </section>

              <section className="trv-package-section">
                <div className="trv-package-section-heading">
                  <span className="trv-package-section-icon">
                    <i className="bi bi-clock"></i>
                  </span>
                  <div>
                    <h4>Tour Information</h4>
                    <p>Specify the tour arrangements and requirements.</p>
                  </div>
                </div>

                <div className="trv-form-two-columns">
                  <div className="trv-form-field">
                    <label>Reporting Time <span>*</span></label>
                    <input
                      type="time"
                      value={reportingTime}
                      onChange={(e) => setReportingTime(e.target.value)}
                    />
                  </div>

                  <div className="trv-form-field">
                    <label>Maximum Guests <span>*</span></label>
                    <input
                      type="number"
                      min="1"
                      value={maxGuests}
                      onChange={(e) => setMaxGuests(e.target.value)}
                    />
                  </div>
                </div>

                <div className="trv-form-field">
                  <label>Meeting Point <span>*</span></label>
                  <input
                    type="text"
                    value={meetingPoint}
                    onChange={(e) => setMeetingPoint(e.target.value)}
                    placeholder="Enter meeting point"
                  />
                </div>

                <div className="trv-form-two-columns">
                  <div className="trv-form-field">
                    <label>Tour Type</label>
                    <select
                      value={tourType}
                      onChange={(e) => setTourType(e.target.value)}
                    >
                      <option>Friends & Family</option>
                      <option>Group Tour</option>
                      <option>Private Tour</option>
                      <option>Couple Tour</option>
                      <option>Adventure Tour</option>
                      <option>Corporate Tour</option>
                      <option>Family Tour</option>
                    </select>
                  </div>

                  <div className="trv-form-field">
                    <label>Minimum Age</label>
                    <input
                      type="number"
                      min="0"
                      value={minimumAge}
                      onChange={(e) => setMinimumAge(e.target.value)}
                    />
                  </div>
                </div>
              </section>
            </div>

            {/* RIGHT COLUMN */}
            <div className="trv-package-form-column">

              <section className="trv-package-section">
                <div className="trv-package-section-heading">
                  <span className="trv-package-section-icon">
                    <i className="bi bi-stars"></i>
                  </span>
                  <div>
                    <h4>Package Highlights</h4>
                    <p>What makes this tour special?</p>
                  </div>
                </div>

                <ArrayInput
                  label="Package Highlights"
                  items={highlights}
                  setItems={setHighlights}
                  placeholder="Enter package highlight"
                />
              </section>

              <section className="trv-package-section">
                <div className="trv-package-section-heading">
                  <span className="trv-package-section-icon">
                    <i className="bi bi-check2-circle"></i>
                  </span>
                  <div>
                    <h4>Inclusions & Exclusions</h4>
                    <p>Specify what is and isn't included in the package.</p>
                  </div>
                </div>

                <div className="trv-package-subsection">
                  <ArrayInput
                    label="Inclusions"
                    items={inclusions}
                    setItems={setInclusions}
                    placeholder="Enter package inclusion"
                  />
                </div>

                <div className="trv-package-subsection">
                  <ArrayInput
                    label="Exclusions"
                    items={exclusions}
                    setItems={setExclusions}
                    placeholder="Enter package exclusion"
                  />
                </div>
              </section>

              <section className="trv-package-section">
                <div className="trv-package-section-heading">
                  <span className="trv-package-section-icon">
                    <i className="bi bi-translate"></i>
                  </span>
                  <div>
                    <h4>Languages</h4>
                    <p>Languages supported during the tour.</p>
                  </div>
                </div>

                <ArrayInput
                  label="Supported Languages"
                  items={languages}
                  setItems={setLanguages}
                  placeholder="Enter language"
                />
              </section>

              <section className="trv-package-section">
                <div className="trv-package-section-heading">
                  <span className="trv-package-section-icon">
                    <i className="bi bi-calendar3"></i>
                  </span>
                  <div>
                    <h4>Day-wise Itinerary</h4>
                    <p>Add activities and descriptions for each day.</p>
                  </div>
                </div>

                <ItineraryInput
                  days={days}
                  items={itinerary}
                  setItems={setItinerary}
                />
              </section>

              <section className="trv-package-section">
                <div className="trv-package-section-heading">
                  <span className="trv-package-section-icon">
                    <i className="bi bi-building"></i>
                  </span>
                  <div>
                    <h4>Hotel Details</h4>
                    <p>Specify accommodation arrangements.</p>
                  </div>
                </div>

                <HotelInput
                  destinations={destinations}
                  selectedDestinationIds={selectedDestinationIds}
                  hotel={hotel}
                  setHotel={setHotel}
                />
              </section>

              <section className="trv-package-section">
                <div className="trv-package-section-heading">
                  <span className="trv-package-section-icon">
                    <i className="bi bi-bus-front"></i>
                  </span>
                  <div>
                    <h4>Transport Details</h4>
                    <p>Specify the transportation arrangements.</p>
                  </div>
                </div>

                <TransportInput
                  transport={transport}
                  setTransport={setTransport}
                />
              </section>

              <section className="trv-package-section">
                <div className="trv-package-section-heading">
                  <span className="trv-package-section-icon">
                    <i className="bi bi-shield-check"></i>
                  </span>
                  <div>
                    <h4>Cancellation Policy</h4>
                    <p>Explain the cancellation and refund conditions.</p>
                  </div>
                </div>

                <div className="trv-form-field">
                  <label>Cancellation Policy <span>*</span></label>
                  <textarea
                    rows="4"
                    value={cancellationPolicy}
                    onChange={(e) => setCancellationPolicy(e.target.value)}
                    placeholder="Enter cancellation policy..."
                  />
                </div>
              </section>
            </div>
          </div>

          <div className="trv-package-form-actions">
            <button
              type="button"
              className="trv-package-submit"
              onClick={() => handleAddPackage(mode)}
              disabled={saving}
            >
              {saving ? (
                <>
                  <i className="bi bi-arrow-repeat"></i>
                  Saving...
                </>
              ) : (
                <>
                  <i className="bi bi-check2-circle"></i>
                  {mode === "edit" ? "Update Package" : "Create Package"}
                </>
              )}
            </button>

            {mode === "edit" && (
              <button
                type="button"
                className="trv-package-save-new"
                onClick={handleSaveAsNew}
                disabled={saving}
              >
                <i className="bi bi-copy"></i>
                Save As New Package
              </button>
            )}
          </div>
        </>
      )}
    </div>
  );
}
