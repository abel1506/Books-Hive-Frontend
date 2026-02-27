import React from 'react'

function Footer() {
  return (
    <>

    <footer className="bg-primary text-light pt-4 pb-3 mt-5">
      <div className="container">
        <div className="row">

 
          <div className="col-md-4 mb-3">
            <h5 className="fw-bold">Book Hive</h5>
            <p className="small">
              Discover, read, and share your favorite books with the community.
            </p>
          </div>

          <div className="col-md-4 mb-3">
            <h6 className="fw-semibold">Quick Links</h6>
            <ul className="list-unstyled">
              <li><a href="/" className="text-light text-decoration-none">Home</a></li>
              <li><a href="/books" className="text-light text-decoration-none">Books</a></li>
              <li><a href="/about" className="text-light text-decoration-none">About</a></li>
              <li><a href="/contact" className="text-light text-decoration-none">Contact</a></li>
            </ul>
          </div>


          <div className="col-md-4 mb-3">
            <h6 className="fw-semibold">Contact</h6>
            <p className="small mb-1">Email: support@bookhive.com</p>
            <p className="small">Phone: +91 123456789</p>
          </div>

        </div>

        <hr className="border-light" />

        <div className="text-center small">
          ©️ 2026 Book Hive. All rights reserved.
        </div>
      </div>
    </footer>
 

    </>
  )
}

export default Footer