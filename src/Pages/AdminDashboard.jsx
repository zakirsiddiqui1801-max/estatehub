
import { useEffect, useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import './AdminDashboard.css'

const API_URL = 'http://localhost:8090/api'

function AdminDashboard() {
    const navigate = useNavigate()

    const [admin] = useState(() => {
        try {
            const user = localStorage.getItem('adminUser')
            return user ? JSON.parse(user) : null
        } catch {
            return null
        }
    })

    const [properties, setProperties] = useState([])
    const [enquiries, setEnquiries] = useState([])
    const [userStats, setUserStats] = useState({
        totalUsers: 0,
        newUsersThisMonth: 0,
        totalAdmins: 0
    })

    const [loading, setLoading] = useState(true)
    const [enquiriesLoading, setEnquiriesLoading] = useState(true)
    const [statsLoading, setStatsLoading] = useState(true)
    const [statsError, setStatsError] = useState('')

    const [deletingId, setDeletingId] = useState(null)
    const [updatingEnquiryId, setUpdatingEnquiryId] = useState(null)

    const [errorMessage, setErrorMessage] = useState('')
    const [enquiryError, setEnquiryError] = useState('')

    const [isTableScrolling, setIsTableScrolling] = useState(false)
    const scrollTimeout = useRef(null)

    // Table scrollbar
    const handleTableScroll = () => {
        setIsTableScrolling(true)

        window.clearTimeout(scrollTimeout.current)

        scrollTimeout.current = window.setTimeout(() => {
            setIsTableScrolling(false)
        }, 800)
    }

    useEffect(() => {
        return () => {
            window.clearTimeout(scrollTimeout.current)
        }
    }, [])

    // Admin authentication
    useEffect(() => {
        const token = localStorage.getItem('adminToken')

        if (!token || !admin || admin.role !== 'ADMIN') {
            localStorage.removeItem('adminToken')
            localStorage.removeItem('adminUser')
            navigate('/admin/login', { replace: true })
        }
    }, [admin, navigate])

    // Fetch properties and enquiries
    useEffect(() => {
        const token = localStorage.getItem('adminToken')

        if (!token || admin?.role !== 'ADMIN') return

        const fetchProperties = async () => {
            try {
                const response = await fetch(`${API_URL}/properties`)

                if (!response.ok) {
                    throw new Error('Could not load properties')
                }

                const data = await response.json()
                setProperties(Array.isArray(data) ? data : [])

            } catch (error) {
                console.error('Properties fetch error:', error)
                setErrorMessage(error.message)
            } finally {
                setLoading(false)
            }
        }

        const fetchEnquiries = async () => {
            try {
                const response = await fetch(`${API_URL}/enquiries`, {
                    method: 'GET',
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                })

                if (!response.ok) {
                    throw new Error(
                        `Could not load enquiries (${response.status})`
                    )
                }

                const data = await response.json()
                setEnquiries(Array.isArray(data) ? data : [])

            } catch (error) {
                console.error('Enquiries fetch error:', error)
                setEnquiryError(error.message)
            } finally {
                setEnquiriesLoading(false)
            }
        }

        const fetchUserStats = async () => {
            try {
                const response = await fetch(`${API_URL}/admin/user-stats`, {
                    method: 'GET',
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                })

                if (!response.ok) {
                    throw new Error(
                        `Could not load user statistics (${response.status})`
                    )
                }

                const data = await response.json()
                setUserStats(data)
            } catch (error) {
                console.error('User statistics fetch error:', error)
                setStatsError(error.message)
            } finally {
                setStatsLoading(false)
            }
        }

        fetchProperties()
        fetchEnquiries()
        fetchUserStats()

    }, [admin])

    // Logout
    const handleLogout = () => {
        localStorage.removeItem('adminToken')
        localStorage.removeItem('adminUser')
        navigate('/admin/login', { replace: true })
    }

    // Delete property
    const handleDeleteProperty = async (property) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete "${property.title}"?`
        )

        if (!confirmed) return

        const token = localStorage.getItem('adminToken')

        if (!token) {
            navigate('/admin/login', { replace: true })
            return
        }

        setDeletingId(property.id)
        setErrorMessage('')

        try {
            const response = await fetch(
                `${API_URL}/properties/${property.id}`,
                {
                    method: 'DELETE',
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            )

            if (!response.ok) {
                throw new Error('Could not delete property. Please try again.')
            }

            setProperties(prev =>
                prev.filter(item => item.id !== property.id)
            )

        } catch (error) {
            setErrorMessage(error.message)
        } finally {
            setDeletingId(null)
        }
    }

    // Update enquiry status
    const handleEnquiryStatusUpdate = async (enquiryId, newStatus) => {
        const token = localStorage.getItem('adminToken')

        if (!token) {
            navigate('/admin/login', { replace: true })
            return
        }

        setUpdatingEnquiryId(enquiryId)
        setEnquiryError('')

        try {
            const response = await fetch(
                `${API_URL}/enquiries/${enquiryId}/status`,
                {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        status: newStatus
                    })
                }
            )

            if (!response.ok) {
                throw new Error(
                    `Could not update enquiry status (${response.status})`
                )
            }

            const updatedEnquiry = await response.json()

            setEnquiries(prev =>
                prev.map(item =>
                    item.enquiryId === enquiryId
                        ? updatedEnquiry
                        : item
                )
            )

        } catch (error) {
            console.error('Enquiry status update error:', error)
            setEnquiryError(error.message)
        } finally {
            setUpdatingEnquiryId(null)
        }
    }

    // Format enquiry date
    const formatDate = (date) => {
        if (!date) return 'N/A'

        return new Date(date).toLocaleString('en-IN', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        })
    }

    // Status badge class
    const getStatusClass = (status) => {
        switch (status) {
            case 'PENDING':
                return 'admin-status-pending'
            case 'CONTACTED':
                return 'admin-status-contacted'
            case 'RESOLVED':
                return 'admin-status-resolved'
            default:
                return ''
        }
    }

    if (!admin || admin.role !== 'ADMIN') {
        return null
    }

    return (
        <div className="admin-dashboard">

            {/* SIDEBAR */}
            <aside className="admin-sidebar">

                <div className="admin-brand">
                    <h2>Estate<span>Hub</span></h2>
                    <p>ADMIN PANEL</p>
                </div>

                <nav className="admin-nav">

                    <a href="/admin/dashboard" className="active">
                        <span>▦</span> Dashboard
                    </a>

                    <a href="#admin-properties">
                        <span>⌂</span> Properties
                    </a>

                    <a href="#admin-enquiries">
                        <span>✉</span> Enquiries
                    </a>

                    <a href="/home">
                        <span>⌂</span> View Website
                    </a>

                </nav>

                <div className="admin-sidebar-bottom">
                    <p>Logged in as</p>
                    <h4>{admin.fullName}</h4>

                    <button
                        className="admin-logout"
                        onClick={handleLogout}
                    >
                        Logout
                    </button>
                </div>

            </aside>

            {/* MAIN CONTENT */}
            <main className="admin-main">

                {/* TOPBAR */}
                <header className="admin-topbar">

                    <div>
                        <h2>Dashboard</h2>
                        <p>Manage your EstateHub website</p>
                    </div>

                    <div className="admin-profile">

                        <div className="admin-avatar">
                            {admin.fullName?.charAt(0)?.toUpperCase() || 'A'}
                        </div>

                        <div>
                            <strong>{admin.fullName}</strong>
                            <small>Administrator</small>
                        </div>

                    </div>

                </header>

                {/* WELCOME */}
                <section className="admin-welcome">

                    <div>
                        <h1>Welcome back, {admin.fullName}!</h1>
                        <p>
                            Here's what's happening with your real estate business.
                        </p>
                    </div>

                    <span className="admin-welcome-icon">⌂</span>

                </section>

                {/* STATISTICS */}
                <section className="admin-stats">

                    <div className="admin-stat-card">
                        <div className="admin-stat-icon">⌂</div>
                        <div>
                            <p>Total Properties</p>
                            <h2>{loading ? '...' : properties.length}</h2>
                        </div>
                    </div>

                    <div className="admin-stat-card">
                        <div className="admin-stat-icon">✓</div>
                        <div>
                            <p>Available Properties</p>
                            <h2>{loading ? '...' : properties.length}</h2>
                        </div>
                    </div>

                    <div className="admin-stat-card">
                        <div className="admin-stat-icon">✉</div>
                        <div>
                            <p>Total Enquiries</p>
                            <h2>{enquiriesLoading ? '...' : enquiries.length}</h2>
                        </div>
                    </div>

                    <div className="admin-stat-card">
                        <div className="admin-stat-icon">◷</div>
                        <div>
                            <p>Pending Enquiries</p>
                            <h2>
                                {enquiriesLoading
                                    ? '...'
                                    : enquiries.filter(
                                        item => item.status === 'PENDING'
                                    ).length}
                            </h2>
                        </div>
                    </div>

                    <div className="admin-stat-card">
                        <div className="admin-stat-icon">👥</div>
                        <div>
                            <p>Registered Users</p>
                            <h2>{statsLoading ? '...' : userStats.totalUsers}</h2>
                        </div>
                    </div>

                    <div className="admin-stat-card">
                        <div className="admin-stat-icon">◷</div>
                        <div>
                            <p>New Users This Month</p>
                            <h2>{statsLoading ? '...' : userStats.newUsersThisMonth}</h2>
                        </div>
                    </div>

                    <div className="admin-stat-card">
                        <div className="admin-stat-icon">♛</div>
                        <div>
                            <p>Total Admins</p>
                            <h2>{statsLoading ? '...' : userStats.totalAdmins}</h2>
                        </div>
                    </div>

                </section>

                {statsError && (
                    <p className="admin-error-message">{statsError}</p>
                )}

                {/* PROPERTIES SECTION */}
                <section
                    className="admin-properties-section"
                    id="admin-properties"
                >

                    <div className="admin-section-header">

                        <div>
                            <h2>Recent Properties</h2>
                            <p>Properties currently listed on EstateHub</p>
                        </div>

                        <button
                            className="admin-add-button"
                            onClick={() => navigate('/home')}
                        >
                            View Properties
                        </button>

                        <button
                            className="admin-add-button"
                            onClick={() => navigate('/admin/add-property')}
                        >
                            + Add Property
                        </button>

                    </div>

                    {errorMessage && (
                        <p className="admin-error-message">
                            {errorMessage}
                        </p>
                    )}

                    <div
                        className={`admin-table-wrapper ${
                            isTableScrolling ? 'is-scrolling' : ''
                        }`}
                        onScroll={handleTableScroll}
                    >

                        <table className="admin-table">

                            <thead>
                                <tr>
                                    <th>Property</th>
                                    <th>Location</th>
                                    <th>Price</th>
                                    <th>Status</th>
                                    <th>Action</th>
                                </tr>
                            </thead>

                            <tbody>

                                {loading ? (

                                    <tr>
                                        <td colSpan="5" className="admin-empty">
                                            Loading properties...
                                        </td>
                                    </tr>

                                ) : properties.length === 0 ? (

                                    <tr>
                                        <td colSpan="5" className="admin-empty">
                                            No properties found.
                                        </td>
                                    </tr>

                                ) : (

                                    properties.map(property => (

                                        <tr key={property.id}>

                                            <td>
                                                <strong>
                                                    {property.title || property.name || 'Untitled Property'}
                                                </strong>
                                            </td>

                                            <td>
                                                {property.location || property.address || 'N/A'}
                                            </td>

                                            <td>
                                                {property.price || 'N/A'}
                                            </td>

                                            <td>
                                                <span className="admin-status">
                                                    Listed
                                                </span>
                                            </td>

                                            <td>
                                                <div className="admin-action-buttons">

                                                    <button
                                                        className="admin-edit-button"
                                                        onClick={() =>
                                                            navigate(`/admin/edit-property/${property.id}`)
                                                        }
                                                    >
                                                        Edit
                                                    </button>

                                                    <button
                                                        className="admin-delete-button"
                                                        onClick={() =>
                                                            handleDeleteProperty(property)
                                                        }
                                                        disabled={deletingId === property.id}
                                                    >
                                                        {deletingId === property.id
                                                            ? 'Deleting...'
                                                            : 'Delete'}
                                                    </button>

                                                </div>
                                            </td>

                                        </tr>

                                    ))

                                )}

                            </tbody>

                        </table>

                    </div>

                </section>

                {/* ENQUIRIES MANAGEMENT */}
                <section
                    className="admin-enquiries-section"
                    id="admin-enquiries"
                >

                    <div className="admin-section-header">

                        <div>
                            <h2>Property Enquiries</h2>
                            <p>
                                Manage customer enquiries and update their status
                            </p>
                        </div>

                        <button
                            className="admin-add-button"
                            onClick={() => window.location.reload()}
                        >
                            Refresh Enquiries
                        </button>

                    </div>

                    {enquiryError && (
                        <p className="admin-error-message">
                            {enquiryError}
                        </p>
                    )}

                    <div
                        className={`admin-table-wrapper ${
                            isTableScrolling ? 'is-scrolling' : ''
                        }`}
                        onScroll={handleTableScroll}
                    >

                        <table className="admin-enquiries-table">

                            <thead>
                                <tr>
                                    <th>Customer</th>
                                    <th>Property</th>
                                    <th>Phone</th>
                                    <th>Message</th>
                                    <th>Date</th>
                                    <th>Status</th>
                                </tr>
                            </thead>

                            <tbody>

                                {enquiriesLoading ? (

                                    <tr>
                                        <td colSpan="6" className="admin-empty">
                                            Loading enquiries...
                                        </td>
                                    </tr>

                                ) : enquiries.length === 0 ? (

                                    <tr>
                                        <td colSpan="6" className="admin-empty">
                                            No enquiries found.
                                        </td>
                                    </tr>

                                ) : (

                                    enquiries.map(enquiry => (

                                        <tr key={enquiry.enquiryId}>

                                            <td>
                                                <div className="admin-customer-info">
                                                    <strong>
                                                        {enquiry.customerName || 'Unknown'}
                                                    </strong>

                                                    <small>
                                                        {enquiry.customerEmail || 'N/A'}
                                                    </small>
                                                </div>
                                            </td>

                                            <td>
                                                <strong>
                                                    {enquiry.propertyTitle || 'N/A'}
                                                </strong>
                                            </td>

                                            <td>
                                                {enquiry.phone || 'N/A'}
                                            </td>

                                            <td>
                                                <div className="admin-enquiry-message">
                                                    {enquiry.message || 'No message'}
                                                </div>
                                            </td>

                                            <td>
                                                <span className="admin-enquiry-date">
                                                    {formatDate(enquiry.createdAt)}
                                                </span>
                                            </td>

                                            <td>

                                                <select
                                                    className={`admin-status-select ${getStatusClass(enquiry.status)}`}
                                                    value={enquiry.status}
                                                    disabled={
                                                        updatingEnquiryId === enquiry.enquiryId
                                                    }
                                                    onChange={(e) =>
                                                        handleEnquiryStatusUpdate(
                                                            enquiry.enquiryId,
                                                            e.target.value
                                                        )
                                                    }
                                                >

                                                    <option value="PENDING">
                                                        PENDING
                                                    </option>

                                                    <option value="CONTACTED">
                                                        CONTACTED
                                                    </option>

                                                    <option value="RESOLVED">
                                                        RESOLVED
                                                    </option>

                                                </select>

                                                {updatingEnquiryId === enquiry.enquiryId && (
                                                    <small>
                                                        Updating...
                                                    </small>
                                                )}

                                            </td>

                                        </tr>

                                    ))

                                )}

                            </tbody>

                        </table>

                    </div>

                </section>

            </main>

        </div>
    )
}

export default AdminDashboard
