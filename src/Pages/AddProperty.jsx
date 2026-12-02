
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './AddProperty.css'

const initialForm = {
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
}

function AddProperty() {
  const navigate = useNavigate()

  const [form, setForm] = useState(initialForm)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target

    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    const token = localStorage.getItem('adminToken')

    if (!token) {
      navigate('/admin/login', { replace: true })
      return
    }

    if (!form.title.trim() || !form.description.trim() ||
        !form.location.trim() || !form.city.trim() ||
        !form.propertyType.trim() || !form.imageUrl.trim()) {
      setError('Please fill in all required fields.')
      return
    }

    if (!Number.isFinite(Number(form.price)) || Number(form.price) <= 0) {
      setError('Please enter a valid property price.')
      return
    }

    if (!Number.isInteger(Number(form.area)) || Number(form.area) <= 0) {
      setError('Please enter a valid area in square feet.')
      return
    }

    if (!Number.isInteger(Number(form.bedrooms)) || Number(form.bedrooms) < 0 ||
        !Number.isInteger(Number(form.bathrooms)) || Number(form.bathrooms) < 0) {
      setError('Please enter valid bedroom and bathroom counts.')
      return
    }

    try {
      setLoading(true)

      const payload = {
        ...form,
        title: form.title.trim(),
        description: form.description.trim(),
        location: form.location.trim(),
        city: form.city.trim(),
        propertyType: form.propertyType.trim(),
        price: Number(form.price),
        bedrooms: Number(form.bedrooms),
        bathrooms: Number(form.bathrooms),
        area: Number(form.area),
        imageUrl: form.imageUrl.trim()
      }

      const response = await fetch('http://localhost:8090/api/properties', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      })

      const data = await response.json().catch(() => null)

      if (!response.ok) {
        throw new Error(data?.message || data?.error || 'Failed to add property.')
      }

      setSuccess('Property added successfully!')
      setForm(initialForm)
    } catch (err) {
      setError(err.message || 'Something went wrong.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="add-property-page">
      <div className="add-property-header">
        <div>
          <p className="add-property-eyebrow">ESTATEHUB ADMIN PANEL</p>
          <h1>Add New Property</h1>
          <p>Enter the details below to list a new property.</p>
        </div>

        <button
          type="button"
          className="add-property-back"
          onClick={() => navigate('/admin/dashboard')}
        >
          Back to Dashboard
        </button>
      </div>

      <form className="add-property-form" onSubmit={handleSubmit}>
        <section className="add-property-section">
          <h2>Basic Information</h2>

          <div className="add-property-grid">
            <div className="add-property-field full-width">
              <label htmlFor="title">Property Title *</label>
              <input
                id="title"
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="e.g. Premium 3 BHK Apartment"
                required
              />
            </div>

            <div className="add-property-field">
              <label htmlFor="propertyType">Property Type *</label>
              <select
                id="propertyType"
                name="propertyType"
                value={form.propertyType}
                onChange={handleChange}
                required
              >
                <option value="">Select property type</option>
                <option value="Apartment">Apartment</option>
                <option value="Villa">Villa</option>
                <option value="House">House</option>
                <option value="Plot">Plot</option>
                <option value="Commercial">Commercial</option>
              </select>
            </div>

            <div className="add-property-field">
              <label htmlFor="purpose">Purpose *</label>
              <select
                id="purpose"
                name="purpose"
                value={form.purpose}
                onChange={handleChange}
                required
              >
                <option value="SALE">For Sale</option>
                <option value="RENT">For Rent</option>
              </select>
            </div>

            <div className="add-property-field full-width">
              <label htmlFor="description">Description *</label>
              <textarea
                id="description"
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Describe the property..."
                rows="5"
                required
              />
            </div>
          </div>
        </section>

        <section className="add-property-section">
          <h2>Location Details</h2>

          <div className="add-property-grid">
            <div className="add-property-field">
              <label htmlFor="city">City *</label>
              <input
                id="city"
                name="city"
                value={form.city}
                onChange={handleChange}
                placeholder="e.g. Noida"
                required
              />
            </div>

            <div className="add-property-field">
              <label htmlFor="location">Full Location / Address *</label>
              <input
                id="location"
                name="location"
                value={form.location}
                onChange={handleChange}
                placeholder="e.g. Sector 62, Noida"
                required
              />
            </div>
          </div>
        </section>

        <section className="add-property-section">
          <h2>Property Details</h2>

          <div className="add-property-grid">
            <div className="add-property-field">
              <label htmlFor="price">Price (₹) *</label>
              <input
                id="price"
                name="price"
                type="number"
                min="0.01"
                step="0.01"
                value={form.price}
                onChange={handleChange}
                placeholder="8500000"
                required
              />
            </div>

            <div className="add-property-field">
              <label htmlFor="area">Area (sq. ft.) *</label>
              <input
                id="area"
                name="area"
                type="number"
                min="1"
                step="1"
                value={form.area}
                onChange={handleChange}
                placeholder="1500"
                required
              />
            </div>

            <div className="add-property-field">
              <label htmlFor="bedrooms">Bedrooms *</label>
              <input
                id="bedrooms"
                name="bedrooms"
                type="number"
                min="0"
                step="1"
                value={form.bedrooms}
                onChange={handleChange}
                placeholder="3"
                required
              />
            </div>

            <div className="add-property-field">
              <label htmlFor="bathrooms">Bathrooms *</label>
              <input
                id="bathrooms"
                name="bathrooms"
                type="number"
                min="0"
                step="1"
                value={form.bathrooms}
                onChange={handleChange}
                placeholder="2"
                required
              />
            </div>
          </div>
        </section>

        <section className="add-property-section">
          <h2>Property Image</h2>

          <div className="add-property-field">
            <label htmlFor="imageUrl">Image URL *</label>
            <input
              id="imageUrl"
              name="imageUrl"
              type="url"
              value={form.imageUrl}
              onChange={handleChange}
              placeholder="https://example.com/property.jpg"
              required
            />
            <small>Paste a publicly accessible image URL.</small>
          </div>
        </section>

        <section className="add-property-section add-property-featured">
          <label>
            <input
              type="checkbox"
              name="featured"
              checked={form.featured}
              onChange={handleChange}
            />
            Mark as Featured Property
          </label>
        </section>

        {error && <div className="add-property-error" role="alert">{error}</div>}
        {success && <div className="add-property-success" role="status">{success}</div>}

        <div className="add-property-actions">
          <button
            type="button"
            className="add-property-cancel"
            onClick={() => navigate('/admin/dashboard')}
          >
            Cancel
          </button>

          <button
            type="submit"
            className="add-property-submit"
            disabled={loading}
          >
            {loading ? 'Adding Property...' : 'Add Property'}
          </button>
        </div>
      </form>
    </div>
  )
}

export default AddProperty
