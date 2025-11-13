import React from "react";

function Projects() {
  return (
    <section className="mb-5">
      <h2 className="text-primary mb-3">Projects</h2>
      <div className="row g-3">
        <div className="col-md-4">
          <div className="card h-100">
            <div className="card-body">
              <h5 className="card-title">Simple E-commerce UI/UX</h5>
              <p className="card-text">A basic ui using HTML, CSS, and JavaScript.</p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card h-100">
            <div className="card-body">
              <h5 className="card-title">To-Do List App</h5>
              <p className="card-text">A React app for adding and deleting daily tasks.</p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card h-100">
            <div className="card-body">
              <h5 className="card-title">Task Management Application</h5>
              <p className="card-text">A Laravel and React CRUD app for managing student data.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Projects;
