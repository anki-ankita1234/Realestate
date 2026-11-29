import React from 'react'
import { Link, useSearchParams } from 'react-router-dom'

const propertyList = [
  {
    id: 1,
    name: 'Aliva Priva Jalvin',
    address: '1087 Pin Oak Drive, Clinton, USA',
    beds: 4,
    baths: 2,
    area: '1203 Sqft.',
    purpose: 'Buy',
    type: 'House',
    image: '/images/item15.png'
  },
  {
    id: 2,
    name: 'Modern Family Villa',
    address: 'Miami, Florida, USA',
    beds: 3,
    baths: 2,
    area: '1450 Sqft.',
    purpose: 'Rent',
    type: 'Villa',
    image: '/images/item16.png'
  },
  {
    id: 3,
    name: 'City Comfort Apartment',
    address: 'Chicago, Illinois, USA',
    beds: 2,
    baths: 1,
    area: '980 Sqft.',
    purpose: 'Buy',
    type: 'Apartment',
    image: '/images/item17.png'
  }
]

const Properties = () => {

  const [searchParams] = useSearchParams()

  const purpose = searchParams.get('purpose') || ''
  const location = searchParams.get('location') || ''
  const type = searchParams.get('type') || ''

  const filteredProperties = propertyList.filter((item) => {

    return (
      (!purpose || item.purpose.toLowerCase() === purpose.toLowerCase()) &&
      (!location || item.address.toLowerCase().includes(location.toLowerCase())) &&
      (!type || item.type.toLowerCase() === type.toLowerCase())
    )

  })

  return (
    <div className="container py-5" style={{ marginTop: '100px' }}>

      <h1 className="text-center mb-4">
        All Properties
      </h1>

      <p className="text-center text-muted mb-5">
        Find Your Dream Home
      </p>

      <div className="row g-4">

        {filteredProperties.length > 0 ? (

          filteredProperties.map((item) => (

            <div className="col-md-6 col-lg-4" key={item.id}>

              <div className="card h-100 shadow">

                <img
                  src={item.image}
                  className="card-img-top"
                  alt={item.name}
                  style={{ height: '230px', objectFit: 'cover' }}
                />

                <div className="card-body">

                  <h4>{item.name}</h4>

                  <p>{item.address}</p>

                  <p>
                    {item.beds} Bed |
                    {item.baths} Bath |
                    {item.area}
                  </p>

                  <span className="badge bg-success">
                    {item.purpose}
                  </span>

                </div>

              </div>

            </div>

          ))

        ) : (

          <div className="col-12 text-center">
            <h4>No Properties Found</h4>
            <p>Please change your search filters.</p>
          </div>

        )}

      </div>

      <div className="text-center mt-5">

        <Link to="/" className="btn btn-success px-4">
          Back To Home
        </Link>

      </div>

    </div>
  )
}

export default Properties