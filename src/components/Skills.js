import React from "react";

function Skills() {
  return (
    <section className="mb-5">
      <h2 className="text-primary mb-3">Skills</h2>
      <div className="row">
        <div className="col-md-6">
          <ul className="list-group">
            <li className="list-group-item">HTML & CSS</li>
            <li className="list-group-item">JavaScript</li>
            <li className="list-group-item">React.js (Components & Hooks)</li>
          </ul>
        </div>
        <div className="col-md-6">
          <ul className="list-group">
            <li className="list-group-item">PHP & Laravel</li>
            <li className="list-group-item">MySQL Database</li>
            <li className="list-group-item">Git & GitHub</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Skills;
