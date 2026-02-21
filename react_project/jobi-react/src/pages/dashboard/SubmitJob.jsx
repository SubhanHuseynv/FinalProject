import React, { useState } from 'react';

const SubmitJob = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    jobType: '',
    salaryType: '',
    salaryMin: '',
    salaryMax: '',
    experience: '',
    location: '',
    industry: '',
    englishLevel: ''
  });

  const [skills, setSkills] = useState([]);
  const [newSkill, setNewSkill] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const addSkill = (skill) => {
    if (skill && !skills.includes(skill)) {
      setSkills([...skills, skill]);
    }
  };

  const removeSkill = (skillToRemove) => {
    setSkills(skills.filter(skill => skill !== skillToRemove));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Job data:', { ...formData, skills });
  };

  const suggestedSkills = ['React', 'JavaScript', 'Python', 'Java', 'Node.js', 'SQL', 'AWS', 'Docker', 'Git', 'Agile'];

  return (
    <div>
      <h2 className="mb-4">Post a New Job</h2>

      <form onSubmit={handleSubmit}>
        <div className="card border-0 shadow-sm mb-4">
          <div className="card-body p-4">
            <h5 className="mb-4">Job Details</h5>
            
            <div className="mb-3">
              <label className="form-label">Job Title*</label>
              <input 
                type="text" 
                className="form-control" 
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="e.g. Senior React Developer"
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Job Description*</label>
              <textarea 
                className="form-control" 
                rows="5"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Write detailed information about the job..."
              ></textarea>
            </div>

            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">Category</label>
                <select 
                  className="form-select"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                >
                  <option value="">Select</option>
                  <option value="design">Design</option>
                  <option value="development">IT & Development</option>
                  <option value="marketing">Marketing</option>
                  <option value="finance">Finance</option>
                </select>
              </div>
              <div className="col-md-6 mb-3">
                <label className="form-label">Job Type</label>
                <select 
                  className="form-select"
                  name="jobType"
                  value={formData.jobType}
                  onChange={handleChange}
                >
                  <option value="">Select</option>
                  <option value="fulltime">Full Time</option>
                  <option value="parttime">Part Time</option>
                  <option value="contract">Contract</option>
                  <option value="remote">Remote</option>
                </select>
              </div>
              <div className="col-md-4 mb-3">
                <label className="form-label">Salary Type*</label>
                <select 
                  className="form-select"
                  name="salaryType"
                  value={formData.salaryType}
                  onChange={handleChange}
                >
                  <option value="">Select</option>
                  <option value="monthly">Monthly</option>
                  <option value="yearly">Yearly</option>
                  <option value="hourly">Hourly</option>
                </select>
              </div>
              <div className="col-md-4 mb-3">
                <label className="form-label">Minimum Salary</label>
                <input 
                  type="number" 
                  className="form-control"
                  name="salaryMin"
                  value={formData.salaryMin}
                  onChange={handleChange}
                  placeholder="Min"
                />
              </div>
              <div className="col-md-4 mb-3">
                <label className="form-label">Maximum Salary</label>
                <input 
                  type="number" 
                  className="form-control"
                  name="salaryMax"
                  value={formData.salaryMax}
                  onChange={handleChange}
                  placeholder="Max"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="card border-0 shadow-sm mb-4">
          <div className="card-body p-4">
            <h5 className="mb-4">Skills & Experience</h5>
            
            <div className="mb-4">
              <label className="form-label">Required Skills*</label>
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
              <div className="input-group mb-2">
                <input 
                  type="text" 
                  className="form-control" 
                  placeholder="Add skill"
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      addSkill(newSkill);
                      setNewSkill('');
                    }
                  }}
                />
                <button 
                  className="btn btn-success" 
                  type="button"
                  onClick={() => {
                    addSkill(newSkill);
                    setNewSkill('');
                  }}
                >
                  <i className="bi bi-plus"></i>
                </button>
              </div>
              <div className="d-flex flex-wrap gap-2">
                {suggestedSkills.filter(s => !skills.includes(s)).map((skill, index) => (
                  <button 
                    key={index}
                    type="button"
                    className="btn btn-sm btn-outline-secondary"
                    onClick={() => addSkill(skill)}
                  >
                    {skill}
                  </button>
                ))}
              </div>
            </div>

            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">Experience Level*</label>
                <select 
                  className="form-select"
                  name="experience"
                  value={formData.experience}
                  onChange={handleChange}
                >
                  <option value="">Select</option>
                  <option value="entry">Entry Level</option>
                  <option value="junior">Junior (0-2 years)</option>
                  <option value="mid">Mid-Level (2-5 years)</option>
                  <option value="senior">Senior (5+ years)</option>
                </select>
              </div>
              <div className="col-md-6 mb-3">
                <label className="form-label">Location*</label>
                <select 
                  className="form-select"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                >
                  <option value="">Select</option>
                  <option value="baku">Baku</option>
                  <option value="remote">Remote</option>
                  <option value="hybrid">Hybrid</option>
                </select>
              </div>
              <div className="col-md-6 mb-3">
                <label className="form-label">Industry*</label>
                <select 
                  className="form-select"
                  name="industry"
                  value={formData.industry}
                  onChange={handleChange}
                >
                  <option value="">Select</option>
                  <option value="it">IT</option>
                  <option value="finance">Finance</option>
                  <option value="marketing">Marketing</option>
                  <option value="healthcare">Healthcare</option>
                </select>
              </div>
              <div className="col-md-6 mb-3">
                <label className="form-label">English Level</label>
                <select 
                  className="form-select"
                  name="englishLevel"
                  value={formData.englishLevel}
                  onChange={handleChange}
                >
                  <option value="">Select</option>
                  <option value="basic">Basic</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="fluent">Fluent</option>
                  <option value="native">Native</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        <div className="card border-0 shadow-sm mb-4">
          <div className="card-body p-4">
            <h5 className="mb-4">Add File</h5>
            <input type="file" className="form-control" />
            <small className="text-muted">You can upload additional documents (PDF, DOC)</small>
          </div>
        </div>

        <div className="d-flex gap-2">
          <button type="submit" className="btn btn-success btn-lg">Post Job</button>
          <button type="button" className="btn btn-outline-secondary btn-lg">Cancel</button>
        </div>
      </form>
    </div>
  );
};

export default SubmitJob;
