
import { useState } from "react";
import Navbar from "../Navbar";
import Footer from "../Footer";
import { usePets } from "../context/PetContext";
import Modal from "../components/Modal";
import Toast from "../components/Toast";

const emptyPet = {
    name: "",
    type: "Dog",
    age: "",
    gender: "Unknown",
    location: "",
    status: "Ready to adopt",
    image: "",
    description: ""
};

function AdminDashboard() {
    const { pets, addPet, updatePet, deletePet, applications, updateApplicationStatus, stories, updateStoryStatus } = usePets();

    const [showModal, setShowModal] = useState(false);
    const [editing, setEditing] = useState(null);
    const [form, setForm] = useState(emptyPet);
    const [toast, setToast] = useState("");

    const openAdd = () => {
        setEditing(null);
        setForm(emptyPet);
        setShowModal(true);
    };

    const openEdit = pet => {
        setEditing(pet);
        setForm({ ...pet });
        setShowModal(true);
    };

    const handleChange = event => {
        setForm({
            ...form,
            [event.target.name]: event.target.value
        });
    };

    const handleSubmit = event => {
        event.preventDefault();

        if (!form.name.trim() || !form.age.trim() ||
            !form.location.trim()) {
            return;
        }

        if (editing) {
            updatePet({ ...form, id: editing.id });
            setToast("Pet updated successfully.");
        } else {
            addPet(form);
            setToast("New pet added successfully.");
        }

        setShowModal(false);
    };

    const handleDelete = id => {
        if (window.confirm("Are you sure you want to delete this pet?")) {
            deletePet(id);
            setToast("Pet deleted successfully.");
        }
    };

    return (
        <>
            <Navbar />

            <main className="ce3-dashboard">
                <div className="eyebrow">ADMIN MANAGEMENT</div>
                <h1>Pet Dashboard</h1>
                <p>Manage TailBridge adoption listings.</p>

                <button className="primary-btn" onClick={openAdd}>
                    + Add New Pet
                </button>

                <section className="admin-workflow-section">
                    <h2>Adoption Applications</h2>
                    <p>Review applications and update the status. The user's My Applications timeline updates automatically in this browser.</p>
                    {applications.length === 0 ? <p className="workflow-empty">No adoption applications have been submitted yet.</p> : <div className="ce3-table-wrap"><table className="ce3-table"><thead><tr><th>Applicant</th><th>Pet</th><th>Contact</th><th>Current status</th><th>Update status</th></tr></thead><tbody>
                        {applications.map(application => <tr key={application.id}><td>{application.name}<small>{application.id}</small></td><td>{application.petName}</td><td>{application.email}<br />{application.phone}</td><td>{application.status}</td><td><select aria-label={`Update status for ${application.name}`} value={application.status} onChange={event => updateApplicationStatus(application.id, event.target.value)}><option>Submitted</option><option>Under Review</option><option>Approved</option><option>Completed</option></select></td></tr>)}
                    </tbody></table></div>}
                </section>

                <section className="admin-workflow-section">
                    <h2>Story Submissions</h2>
                    <p>Only stories approved here will appear on the public Stories page.</p>
                    {stories.length === 0 ? <p className="workflow-empty">No story submissions yet. Users can submit one from Contact Us.</p> : <div className="ce3-table-wrap"><table className="ce3-table"><thead><tr><th>Story</th><th>Submitted by</th><th>Preview</th><th>Status</th><th>Moderate</th></tr></thead><tbody>
                        {stories.map(story => <tr key={story.id}><td>{story.title}</td><td>{story.name}<br />{story.email}</td><td>{story.text}</td><td>{story.status}</td><td><select aria-label={`Moderate ${story.title}`} value={story.status} onChange={event => updateStoryStatus(story.id, event.target.value)}><option>Pending</option><option>Approved</option><option>Rejected</option></select></td></tr>)}
                    </tbody></table></div>}
                </section>

                <div className="ce3-table-wrap">
                    <h2>Manage Pets</h2>
                    <table className="ce3-table">
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Type</th>
                                <th>Age</th>
                                <th>Location</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {pets.map(pet => (
                                <tr key={pet.id}>
                                    <td>{pet.name}</td>
                                    <td>{pet.type}</td>
                                    <td>{pet.age}</td>
                                    <td>{pet.location}</td>
                                    <td>
                                        <button onClick={() => openEdit(pet)}>
                                            Edit
                                        </button>

                                        <button onClick={() => handleDelete(pet.id)}>
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </main>

            {showModal && (
                <Modal
                    title={editing ? "Update Pet" : "Add New Pet"}
                    onClose={() => setShowModal(false)}
                >
                    <form className="ce3-pet-form" onSubmit={handleSubmit}>
                        <label>
                            Pet name
                            <input
                                name="name"
                                value={form.name}
                                onChange={handleChange}
                                required
                            />
                        </label>

                        <label>
                            Type
                            <select name="type" value={form.type} onChange={handleChange}>
                                <option>Dog</option>
                                <option>Cat</option>
                                <option>Other</option>
                            </select>
                        </label>

                        <label>
                            Age
                            <input
                                name="age"
                                value={form.age}
                                onChange={handleChange}
                                required
                            />
                        </label>

                        <label>
                            Gender
                            <select name="gender" value={form.gender} onChange={handleChange}>
                                <option>Unknown</option>
                                <option>Male</option>
                                <option>Female</option>
                            </select>
                        </label>

                        <label>
                            Location
                            <input
                                name="location"
                                value={form.location}
                                onChange={handleChange}
                                required
                            />
                        </label>

                        <label>
                            Image URL
                            <input
                                name="image"
                                type="url"
                                value={form.image}
                                onChange={handleChange}
                            />
                        </label>

                        <label className="ce3-form-wide">
                            Description
                            <textarea
                                name="description"
                                value={form.description}
                                onChange={handleChange}
                            />
                        </label>

                        <button className="primary-btn" type="submit">
                            Save Pet
                        </button>
                    </form>
                </Modal>
            )}

            <Toast message={toast} onClose={() => setToast("")} />

            <Footer />
        </>
    );
}

export default AdminDashboard;
