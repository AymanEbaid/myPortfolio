import React from 'react'
import { FaCertificate, FaGraduationCap } from 'react-icons/fa'

const Certificates = () => {
  return (
    <div 
      id="certificates" 
      className="d-flex flex-column justify-content-center align-items-center min-vh-100 mt-4 Certifications"
    >
      {/* Certificates Section */}
      <h2 className="fw-bold mb-5 text-center text-white" data-aos="fade-up">
        My Certifications
      </h2>
      
      <div className="container">
        <div className="row g-4">
          {/* Full Stack Diploma */}
          <div className="col-md-6" data-aos="fade-right">
            <div className="p-4 rounded-4 shadow-sm h-100 d-flex gap-3 certificate-card">
              <div className="certificate-icon">
                <FaCertificate className="fs-2 text-info" />
              </div>
              <div>
                <h5 className="fw-bold mb-2 text-white">Full Stack Diploma</h5>
                <p className="mb-2 text-light">
                  Successfully completed{" "}
                  <strong>
                    Full Stack Diploma (Intake #Full Stack PHP Alex 120)
                  </strong>
                </p>
                <p className="mb-2 text-light">
                  <strong>Duration:</strong> 220 Hours <br />
                  <strong>Period:</strong> 29 Dec 2024 – 8 Jul 2025 <br />
                  <strong>Grade:</strong> 95%
                </p>
                <p className="mb-0 text-light">
                  <strong>Covered Topics:</strong> HTML, CSS, JavaScript,
                  Bootstrap, jQuery, React.js, OOP, PHP & MySQL, Laravel.
                </p>
              </div>
            </div>
          </div>

          {/* Bachelor's Degree */}
          <div className="col-md-6" data-aos="fade-left">
            <div className="p-4 rounded-4 shadow-sm h-100 d-flex gap-3 certificate-card">
              <div className="certificate-icon">
                <FaGraduationCap className="fs-2 text-info" />
              </div>
              <div>
                <h5 className="fw-bold mb-2 text-white">Bachelor's Degree</h5>
                <p className="mb-2 text-light">
                  B.Sc. in{" "}
                  <strong>
                    Computer Science & Management Information Systems
                  </strong>
                </p>
                <p className="mb-0 text-light">
                  <strong>Grade:</strong> Good <br />
                  <strong>University:</strong> Alexandria University, Egypt <br />
                  <strong>Graduated:</strong> 2023 
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Certificates
