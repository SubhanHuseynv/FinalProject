import React, { useState } from 'react';

const CandidateResume = () => {
  const [skills, setSkills] = useState(['React', 'JavaScript', 'HTML5', 'CSS3']);
  const [newSkill, setNewSkill] = useState('');

  const addSkill = () => {
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      setSkills([...skills, newSkill.trim()]);
      setNewSkill('');
    }
  };

  const removeSkill = (skillToRemove) => {
    setSkills(skills.filter(skill => skill !== skillToRemove));
  };

  return (
    <div>
      <h2 className="mb-4">CV / Resume</h2>

      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body p-4">
          <h5 className="mb-4">CV File</h5>
          
          <div className="mb-3">
            <label className="form-label">Upload CV*</label>
            <div className="border rounded p-3 mb-3 d-flex justify-content-between align-items-center">
              <span>MyCvResume.PDF</span>
              <button className="btn btn-sm btn-outline-danger"><i className="bi bi-x"></i></button>
            </div>
            <div>
              <input type="file" className="form-control" accept=".pdf,.doc,.docx" />
              <small className="text-muted">Upload: .pdf, .doc, .docx</small>
            </div>
          </div>
        </div>
      </div>

      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body p-4">
          <h5 className="mb-4">Overview</h5>
          
          <div className="mb-3">
            <label className="form-label">About Me*</label>
            <textarea 
              className="form-control" 
              rows="4"
              placeholder="Write a brief summary about your professional experience..."
            ></textarea>
          </div>
        </div>
      </div>

      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body p-4">
          <h5 className="mb-4">Education</h5>
          
          <div className="accordion" id="educationAccordion">
            <div className="accordion-item border-0 mb-3">
              <h2 className="accordion-header">
                <button className="accordion-button bg-light" type="button" data-bs-toggle="collapse" data-bs-target="#edu1">
                  Education 1
                </button>
              </h2>
              <div id="edu1" className="accordion-collapse collapse show" data-bs-parent="#educationAccordion">
                <div className="accordion-body">
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Title*</label>
                      <input type="text" className="form-control" placeholder="Bachelor's Degree" />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Institution*</label>
                      <input type="text" className="form-control" placeholder="University name" />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Start Year*</label>
                      <select className="form-select">
                        <option>2020</option>
                        <option>2019</option>
                        <option>2018</option>
                        <option>2017</option>
                      </select>
                    </div>
                    <div className="col-md-6 mb-3">
                      <label className="form-label">End Year*</label>
                      <select className="form-select">
                        <option>2024</option>
                        <option>2023</option>
                        <option>2022</option>
                        <option>2021</option>
                      </select>
                    </div>
                    <div className="col-12 mb-3">
                      <label className="form-label">Description</label>
                      <textarea className="form-control" rows="3" placeholder="Additional information about education..."></textarea>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <button className="btn btn-outline-success">
            <i className="bi bi-plus"></i> Add More
          </button>
        </div>
      </div>

      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body p-4">
          <h5 className="mb-4">Skills & Experience</h5>
          
          <div className="mb-4">
            <label className="form-label">Skills*</label>
            <div className="d-flex flex-wrap gap-2 mb-3">
              {skills.map((skill, index) => (
                <span key={index} className="badge bg-success d-flex align-items-center gap-1 py-2 px-3">
                  {skill}
                  <button 
                    type="button" 
                    className="btn-close btn-close-white" 
                    style={{fontSize: '8px'}}
                    onClick={() => removeSkill(skill)}
                  ></button>
                </span>
              ))}
            </div>
            <div className="input-group">
              <input 
                type="text" 
                className="form-control" 
                placeholder="Add new skill"
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())}
              />
              <button className="btn btn-success" type="button" onClick={addSkill}>
                <i className="bi bi-plus"></i>
              </button>
            </div>
          </div>

          <h6 className="mb-3">Work Experience</h6>
          <div className="accordion" id="experienceAccordion">
            <div className="accordion-item border-0 mb-3">
              <h2 className="accordion-header">
                <button className="accordion-button bg-light" type="button" data-bs-toggle="collapse" data-bs-target="#exp1">
                  Experience 1
                </button>
              </h2>
              <div id="exp1" className="accordion-collapse collapse show" data-bs-parent="#experienceAccordion">
                <div className="accordion-body">
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Position*</label>
                      <input type="text" className="form-control" placeholder="Software Developer" />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Company*</label>
                      <input type="text" className="form-control" placeholder="Company name" />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Start Year*</label>
                      <select className="form-select">
                        <option>2022</option>
                        <option>2021</option>
                        <option>2020</option>
                      </select>
                    </div>
                    <div className="col-md-6 mb-3">
                      <label className="form-label">End Year*</label>
                      <select className="form-select">
                        <option>Present</option>
                        <option>2024</option>
                        <option>2023</option>
                      </select>
                    </div>
                    <div className="col-12 mb-3">
                      <label className="form-label">Description</label>
                      <textarea className="form-control" rows="3" placeholder="Job responsibilities..."></textarea>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <button className="btn btn-outline-success">
            <i className="bi bi-plus"></i> Add More
          </button>
        </div>
      </div>

      <div className="d-flex gap-2">
        <button className="btn btn-success">Save</button>
        <button className="btn btn-outline-secondary">Cancel</button>
      </div>
    </div>
  );
};

export default CandidateResume;
