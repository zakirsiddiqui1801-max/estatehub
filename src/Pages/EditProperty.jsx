
import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import './AddProperty.css'

function EditProperty() {
    const { id } = useParams()
    const navigate = useNavigate()

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        price: '',
        location: '',
        propertyType: '',
        bedrooms: '',
        bathrooms: '',
        imageUrl: '',
        city: '',
        purpose: 'SALE',
        area: '',
        featured: false
    })

    const [loading, setLoading] = useState(true)
    const [isSaving, setIsSaving] = useState(false)
    const [errorMessage, setErrorMessage] = useState('')
    const [successMessage, setSuccessMessage] = useState('')

    useEffect(() => {
        const fetchProperty = async () => {
            const token = localStorage.getItem('adminToken')

            if (!token) {
                navigate('/admin/login', { replace: true })
                return
            }

            try {
                const response = await fetch(
                    `http://localhost:8090/api/properties/${id}`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                )

                if (!response.ok) {
                    throw new Error('Could not load property details.')
                }

                const property = await response.json()

                setFormData({
                    title: property.title || '',
                    description: property.description || '',
                    price: property.price ?? '',
                    location: property.location || '',
                    propertyType: property.propertyType || '',
                    bedrooms: property.bedrooms ?? '',
                    bathrooms: property.bathrooms ?? '',
                    imageUrl: property.imageUrl || '',
                    city: property.city || '',
                    purpose: property.purpose || 'SALE',
                    area: property.area ?? '',
                    featured: Boolean(property.featured)
                })
            } catch (error) {
                setErrorMessage(error.message)
            } finally {
                setLoading(false)
            }
        }

        fetchProperty()
    }, [id, navigate])

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target

        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        setErrorMessage('')
        setSuccessMessage('')

        if (!formData.title.trim() ||
            !formData.description.trim() ||
            !formData.location.trim() ||
            !formData.city.trim() ||
            !formData.propertyType ||
            !formData.imageUrl.trim()) {
            setErrorMessage('Please fill in all required fields.')
            return
        }

        if (!Number.isFinite(Number(formData.price)) ||
            Number(formData.price) <= 0) {
            setErrorMessage('Please enter a valid price.')
            return
        }

        if (!Number.isInteger(Number(formData.area)) ||
            Number(formData.area) <= 0) {
            setErrorMessage('Please enter a valid area.')
            return
        }

        if (!Number.isInteger(Number(formData.bedrooms)) ||
            Number(formData.bedrooms) < 0 ||
            !Number.isInteger(Number(formData.bathrooms)) ||
            Number(formData.bathrooms) < 0) {
            setErrorMessage('Please enter valid bedrooms and bathrooms.')
            return
        }

        const token = localStorage.getItem('adminToken')

        if (!token) {
            navigate('/admin/login', { replace: true })
            return
        }

        const updatedProperty = {
            ...formData,
            title: formData.title.trim(),
            description: formData.description.trim(),
            location: formData.location.trim(),
            city: formData.city.trim(),
            imageUrl: formData.imageUrl.trim(),
            price: Number(formData.price),
            area: Number(formData.area),
            bedrooms: Number(formData.bedrooms),
            bathrooms: Number(formData.bathrooms)
        }

        setIsSaving(true)

        try {
            const response = await fetch(
                `http://localhost:8090/api/properties/${id}`,
                {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify(updatedProperty)
                }
            )

            if (!response.ok) {
                const errorText = await response.text()
                throw new Error(errorText || 'Could not update property.')
            }

            setSuccessMessage('Property updated successfully!')

            setTimeout(() => {
                navigate('/admin/dashboard')
            }, 1200)

        } catch (error) {
            setErrorMessage(error.message)
        } finally {
            setIsSaving(false)
        }
    }

    if (loading) {
        return <div className="add-property-page">Loading property details...</div>
    }

    return (
        <div className="add-property-page">

            <div className="add-property-header">
                <div>
                    <h1>Edit Property</h1>
                    <p>Update your property details</p>
                </div>

                <button
                    type="button"
                    className="admin-add-button"
                    onClick={() => navigate('/admin/dashboard')}
                >
                    Back to Dashboard
                </button>
            </div>

            <form className="add-property-form" onSubmit={handleSubmit}>

                <div className="add-property-section">
                    <h2>Property Information</h2>

                    <div className="add-property-grid">

                        <div className="add-property-field">
                            <label>Property Title *</label>
                            <input
                                name="title"
                                value={formData.title}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="add-property-field">
                            <label>Property Type *</label>
                            <select
                                name="propertyType"
                                value={formData.propertyType}
                                onChange={handleChange}
                                required
                            >
                                <option value="">Select Type</option>
                                <option value="Apartment">Apartment</option>
                                <option value="Villa">Villa</option>
                                <option value="House">House</option>
                                <option value="Plot">Plot</option>
                                <option value="Commercial">Commercial</option>
                            </select>
                        </div>

                        <div className="add-property-field">
                            <label>Purpose *</label>
                            <select
                                name="purpose"
                                value={formData.purpose}
                                onChange={handleChange}
                                required
                            >
                                <option value="SALE">For Sale</option>
                                <option value="RENT">For Rent</option>
                            </select>
                        </div>

                        <div className="add-property-field">
                            <label>City *</label>
                            <input
                                name="city"
                                value={formData.city}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="add-property-field">
                            <label>Location *</label>
                            <input
                                name="location"
                                value={formData.location}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="add-property-field">
                            <label>Price *</label>
                            <input
                                type="number"
                                name="price"
                                value={formData.price}
                                onChange={handleChange}
                                min="1"
                                required
                            />
                        </div>

                        <div className="add-property-field">
                            <label>Area (sq. ft.) *</label>
                            <input
                                type="number"
                                name="area"
                                value={formData.area}
                                onChange={handleChange}
                                min="1"
                                required
                            />
                        </div>

                        <div className="add-property-field">
                            <label>Bedrooms</label>
                            <input
                                type="number"
                                name="bedrooms"
                                value={formData.bedrooms}
                                onChange={handleChange}
                                min="0"
                            />
                        </div>

                        <div className="add-property-field">
                            <label>Bathrooms</label>
                            <input
                                type="number"
                                name="bathrooms"
                                value={formData.bathrooms}
                                onChange={handleChange}
                                min="0"
                            />
                        </div>

                        <div className="add-property-field">
                            <label>Image URL *</label>
                            <input
                                name="imageUrl"
                                value={formData.imageUrl}
                                onChange={handleChange}
                                required
                            />
                        </div>

                    </div>

                    <div className="add-property-field">
                        <label>Description *</label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            rows="5"
                            required
                        />
                    </div>

                    <label className="add-property-featured">
                        <input
                            type="checkbox"
                            name="featured"
                            checked={formData.featured}
                            onChange={handleChange}
                        />
                        Featured Property
                    </label>

                </div>

                {errorMessage && (
                    <p className="add-property-error">{errorMessage}</p>
                )}

                {successMessage && (
                    <p className="add-property-success">{successMessage}</p>
                )}

                <div className="add-property-actions">
                    <button
                        type="button"
                        onClick={() => navigate('/admin/dashboard')}
                    >
                        Cancel
                    </button>

                    <button type="submit" disabled={isSaving}>
                        {isSaving ? 'Updating...' : 'Update Property'}
                    </button>
                </div>

            </form>
        </div>
    )
}

export default EditProperty
