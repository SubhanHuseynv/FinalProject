import React, { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { API_BASE } from '../../api/config';
import { authFetch } from '../../api/api';
import { getProfileIdsFromToken, getDashboardRole } from '../../api/authService';
import { extractApiErrorMessage } from '../../api/errorUtils';

const MyBlogs = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [categories, setCategories] = useState([]);
  const [tags, setTags] = useState([]);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [editError, setEditError] = useState('');
  const [tagError, setTagError] = useState('');
  const [editSuccess, setEditSuccess] = useState('');
  const [editingBlogId, setEditingBlogId] = useState(null);
  const [blogForm, setBlogForm] = useState({
    name: '',
    link: '',
    mainContent: '',
    categoryId: '',
    tagIds: [],
    mainPhoto: null,
    additional: [],
    video: null,
    existingMainImage: null,
    existingAdditional: [],
    existingVideoUrl: null,
    existingVideoName: null,
    removeVideo: false,
    additionalToRemove: [],
    additionalNew: [],
  });

  const role = getDashboardRole();
  const { employerId } = getProfileIdsFromToken();

  const mapBlogError = (msg) => {
    const m = (msg || '').toLowerCase();
    if (m.includes('tag')) return 'Please select at least one valid tag.';
    if (m.includes('category') || m.includes('blog category')) return 'Please select a valid category.';
    if (m.includes('file') && m.includes('invalid')) return 'Invalid image or video file.';
    if (m.includes('bigger') || m.includes('size')) return 'Image file is too large. Maximum 3MB allowed.';
    if (m.includes('employer')) return 'Employer not found. Please log in again.';
    return msg;
  };

  const fetchBlogs = useCallback(async () => {
    if (role !== 'Employer') {
      setBlogs([]);
      setError('Only employer accounts can access this page.');
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError('');
      const params = new URLSearchParams({ page: '1', take: '100' });
      if (employerId) params.append('EmployerId', employerId);
      const res = await authFetch(
        `/Blogs?${params}`,
        {},
        { logoutOnAuthFailure: false }
      );

      if (!res.ok) {
        const errText = await res.text();
        throw new Error(extractApiErrorMessage(errText, 'Failed to load blogs.', res.status));
      }

      const data = await res.json();
      const items = Array.isArray(data)
        ? data
        : Array.isArray(data?.items)
          ? data.items
          : Array.isArray(data?.Items)
            ? data.Items
            : [];
      setBlogs(items);
    } catch (err) {
      setBlogs([]);
      setError(err instanceof Error ? err.message : 'Failed to load blogs.');
    } finally {
      setLoading(false);
    }
  }, [employerId, role]);

  useEffect(() => {
    fetchBlogs();
  }, [fetchBlogs]);

  useEffect(() => {
    const fetchMeta = async () => {
      try {
        const [catRes, tagRes] = await Promise.all([
          fetch(`${API_BASE}/BlogCategories`),
          fetch(`${API_BASE}/BlogTags/blog`),
        ]);
        if (catRes.ok) {
          const d = await catRes.json();
          setCategories(Array.isArray(d) ? d : []);
        }
        if (tagRes.ok) {
          const d = await tagRes.json();
          setTags(Array.isArray(d) ? d : []);
        }
      } catch {
      }
    };
    fetchMeta();
  }, []);

  const resetForm = () => {
    setBlogForm({
      name: '',
      link: '',
      mainContent: '',
      categoryId: '',
      tagIds: [],
      mainPhoto: null,
      additional: [],
      video: null,
      existingMainImage: null,
      existingAdditional: [],
      existingVideoUrl: null,
      existingVideoName: null,
      removeVideo: false,
      additionalToRemove: [],
      additionalNew: [],
    });
    setEditError('');
    setTagError('');
    setEditSuccess('');
    setEditingBlogId(null);
  };

  const openAddModal = () => {
    resetForm();
    setIsAddOpen(true);
  };

  const openEditModal = async (blog) => {
    setEditingBlogId(blog.id);
    setEditError('');
    setTagError('');
    setEditSuccess('');
    setIsEditOpen(true);
    try {
      const res = await authFetch(`/Blogs/${blog.id}`, {}, { logoutOnAuthFailure: false });
      if (res.ok) {
        const full = await res.json();
        const addImgs = full.images || full.Images || [];
        const primaryImg = Array.isArray(addImgs) ? addImgs.find((i) => i?.isPrimary ?? i?.IsPrimary) : null;
        const mainImgDisplay = primaryImg ? (primaryImg.secureUrl ?? primaryImg.SecureUrl ?? primaryImg.imageName ?? primaryImg.ImageName) : (full.mainImage ?? full.MainImage ?? null);
        const addImgsData = Array.isArray(addImgs)
          ? addImgs.filter((i) => !(i?.isPrimary ?? i?.IsPrimary)).map((i) => (typeof i === 'object' ? { imageName: i.imageName ?? i.ImageName, secureUrl: i.secureUrl ?? i.SecureUrl } : { imageName: i, secureUrl: null }))
          : [];
        setBlogForm({
          name: full.name || '',
          link: full.link || full.Link || '',
          mainContent: full.mainContent || '',
          categoryId: full.getCategory?.id || blog.getCategory?.id || '',
          tagIds: full.getTags?.map((t) => t.id) || [],
          mainPhoto: null,
          additional: [],
          video: null,
          existingMainImage: mainImgDisplay || null,
          existingAdditional: addImgsData,
          existingVideoUrl: full.videoUrl ?? full.VideoUrl ?? null,
          existingVideoName: full.videoName ?? full.VideoName ?? null,
          removeVideo: false,
          additionalToRemove: [],
          additionalNew: [],
        });
      } else {
        setBlogForm({
          name: blog.name || '',
          link: blog.link || blog.Link || '',
          mainContent: blog.mainContent || '',
          categoryId: blog.getCategory?.id || '',
          tagIds: [],
          mainPhoto: null,
          additional: [],
          video: null,
          existingMainImage: null,
          existingAdditional: [],
          existingVideoUrl: null,
          existingVideoName: null,
          removeVideo: false,
          additionalToRemove: [],
          additionalNew: [],
        });
      }
    } catch {
      setBlogForm({
        name: blog.name || '',
        link: blog.link || blog.Link || '',
        mainContent: blog.mainContent || '',
        categoryId: blog.getCategory?.id || '',
        tagIds: [],
        mainPhoto: null,
        additional: [],
        video: null,
        existingMainImage: null,
        existingAdditional: [],
        existingVideoUrl: null,
        existingVideoName: null,
        removeVideo: false,
        additionalToRemove: [],
        additionalNew: [],
      });
    }
  };

  const closeAddModal = () => {
    setIsAddOpen(false);
    resetForm();
  };

  const closeEditModal = () => {
    setIsEditOpen(false);
    resetForm();
  };

  const removeExistingAdditional = (imgName) => {
    setBlogForm((prev) => ({
      ...prev,
      additionalToRemove: [...(prev.additionalToRemove || []), imgName],
    }));
  };

  const undoRemoveAdditional = (imgName) => {
    setBlogForm((prev) => ({
      ...prev,
      additionalToRemove: (prev.additionalToRemove || []).filter((n) => n !== imgName),
    }));
  };

  const addNewAdditionalFiles = (files) => {
    setBlogForm((prev) => ({
      ...prev,
      additionalNew: [...(prev.additionalNew || []), ...Array.from(files || [])],
    }));
  };

  const removeNewAdditional = (index) => {
    setBlogForm((prev) => ({
      ...prev,
      additionalNew: (prev.additionalNew || []).filter((_, i) => i !== index),
    }));
  };

  const toggleTag = (tagId) => {
    setTagError('');
    setBlogForm((prev) => ({
      ...prev,
      tagIds: prev.tagIds.includes(tagId)
        ? prev.tagIds.filter((id) => id !== tagId)
        : [...prev.tagIds, tagId],
    }));
  };

  const handleAddBlog = async (e) => {
    e.preventDefault();
    if (!employerId) {
      setEditError('Employer claim not found.');
      return;
    }
    if (!blogForm.name?.trim()) {
      setEditError('Name is required.');
      setTagError('');
      return;
    }
    if (!blogForm.mainContent?.trim()) {
      setEditError('Content is required.');
      setTagError('');
      return;
    }
    if (!blogForm.categoryId || Number(blogForm.categoryId) <= 0) {
      setEditError('Please select category.');
      setTagError('');
      return;
    }
    if (!blogForm.mainPhoto) {
      setEditError('Main photo is required.');
      setTagError('');
      return;
    }
    if (!blogForm.tagIds?.length) {
      setTagError('Please select at least one tag.');
      setEditError('');
      return;
    }

    setSaving(true);
    setEditError('');
    setTagError('');
    try {
      const form = new FormData();
      form.append('Name', blogForm.name.trim());
      form.append('MainContent', blogForm.mainContent.trim());
      form.append('Link', (blogForm.link || '').trim());
      form.append('Category', blogForm.categoryId);
      form.append('EmployerUserId', employerId);
      blogForm.tagIds.forEach((id) => form.append('GetTags', id));
      form.append('MainPhoto', blogForm.mainPhoto);
      if (blogForm.video) form.append('Video', blogForm.video);
      (blogForm.additional || []).forEach((f) => form.append('Additional', f));

      const res = await authFetch('/Blogs', {
        method: 'POST',
        body: form,
      });

      if (!res.ok) {
        const errText = await res.text();
        const msg = extractApiErrorMessage(errText, 'Failed to create blog.', res.status);
        const friendlyMsg = mapBlogError(msg);
        throw new Error(friendlyMsg);
      }

      setEditSuccess('Blog created successfully.');
      await fetchBlogs();
      setTimeout(() => closeAddModal(), 700);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to create blog.';
      const friendlyMsg = mapBlogError(msg);
      if ((msg || '').toLowerCase().includes('tag') || friendlyMsg.includes('tag')) {
        setTagError(friendlyMsg);
        setEditError('');
      } else {
        setEditError(friendlyMsg);
        setTagError('');
      }
    } finally {
      setSaving(false);
    }
  };

  const handleUpdateBlog = async (e) => {
    e.preventDefault();
    if (!employerId || !editingBlogId) return;
    if (!blogForm.name?.trim()) {
      setEditError('Name is required.');
      setTagError('');
      return;
    }
    if (!blogForm.mainContent?.trim()) {
      setEditError('Content is required.');
      setTagError('');
      return;
    }
    if (!blogForm.categoryId || Number(blogForm.categoryId) <= 0) {
      setEditError('Please select category.');
      setTagError('');
      return;
    }
    if (!blogForm.mainPhoto && !blogForm.existingMainImage) {
      setEditError('Main photo is required. Please add or keep the main image.');
      setTagError('');
      return;
    }
    if (!blogForm.tagIds?.length) {
      setTagError('Please select at least one tag.');
      setEditError('');
      return;
    }

    setSaving(true);
    setEditError('');
    setTagError('');
    try {
      const form = new FormData();
      form.append('Name', blogForm.name.trim());
      form.append('MainContent', blogForm.mainContent.trim());
      form.append('Link', (blogForm.link || '').trim());
      form.append('CategoryId', blogForm.categoryId);
      form.append('EmployerUserId', employerId);
      blogForm.tagIds.forEach((id) => form.append('TagIds', id));
      if (blogForm.mainPhoto) form.append('MainPhoto', blogForm.mainPhoto);
      if (blogForm.video) form.append('Video', blogForm.video);
      if (blogForm.removeVideo && blogForm.existingVideoName) form.append('RemoveVideoName', blogForm.existingVideoName);
      (blogForm.additionalToRemove || []).forEach((name) => form.append('RemoveImageNames', name));
      (blogForm.additionalNew || []).forEach((f) => form.append('Additional', f));

      const res = await authFetch(`/Blogs/${editingBlogId}`, {
        method: 'PUT',
        body: form,
      });

      if (!res.ok) {
        const errText = await res.text();
        const msg = extractApiErrorMessage(errText, 'Failed to update blog.', res.status);
        const friendlyMsg = mapBlogError(msg);
        throw new Error(friendlyMsg);
      }

      setEditSuccess('Blog updated successfully.');
      await fetchBlogs();
      setTimeout(() => closeEditModal(), 700);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to update blog.';
      const friendlyMsg = mapBlogError(msg);
      if ((msg || '').toLowerCase().includes('tag') || friendlyMsg.includes('tag')) {
        setTagError(friendlyMsg);
        setEditError('');
      } else {
        setEditError(friendlyMsg);
        setTagError('');
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteBlog = async (blogId) => {
    if (!window.confirm('Are you sure you want to delete this blog?')) return;
    try {
      setDeletingId(blogId);
      setError('');
      const res = await authFetch(`/Blogs/${blogId}`, { method: 'DELETE' }, { logoutOnAuthFailure: false });
      if (!res.ok) {
        const errText = await res.text();
        throw new Error(extractApiErrorMessage(errText, 'Failed to delete blog.', res.status));
      }
      setBlogs((prev) => prev.filter((b) => b.id !== blogId));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete blog.');
    } finally {
      setDeletingId(null);
    }
  };

  const imageUrl = (img) => {
    if (!img) return '/images/blog/blog_01.jpg';
    if (img.startsWith('http')) return img;
    if (img.startsWith('assets/')) return `${API_BASE}/${img}`.replace(/([^:]\/)\/+/g, '$1');
    return `${API_BASE}/assets/images/blog/${img}`.replace(/([^:]\/)\/+/g, '$1');
  };

  if (role !== 'Employer') {
    return (
      <div className="alert alert-danger">
        Only employer accounts can access this page.
      </div>
    );
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-4">
        <h2 className="mb-0">Blogs</h2>
        <div className="d-flex gap-2 align-items-center">
          <button className="btn btn-success" onClick={openAddModal}>
            <i className="bi bi-plus-lg me-1"></i> Add Blog
          </button>
          <button className="btn btn-sm btn-outline-success" onClick={fetchBlogs} disabled={loading}>
            Refresh
          </button>
        </div>
      </div>

      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      {loading && (
        <div className="text-center py-5">
          <div className="spinner-border text-success" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      )}

      {!loading && blogs.length === 0 && (
        <div className="alert alert-info mb-0">
          You have not created any blogs yet.
        </div>
      )}

      {!loading && blogs.length > 0 && (
        <div className="row g-3">
          {blogs.map((blog) => (
            <div key={blog.id} className="col-md-6 col-lg-4">
              <div className="card border-0 shadow-sm h-100">
                <img
                  src={imageUrl(blog.imageSecureUrl ?? blog.image)}
                  className="card-img-top"
                  alt={blog.name}
                  style={{ height: '180px', objectFit: 'cover' }}
                />
                <div className="card-body">
                  <h6 className="card-title">{blog.name}</h6>
                  <small className="text-muted d-block mb-2">
                    {blog.getCategory?.name || '-'} • {blog.createdBy || '-'}
                  </small>
                  <p className="card-text small text-muted" style={{ maxHeight: '60px', overflow: 'hidden' }}>
                    {blog.mainContent?.replace(/<[^>]*>/g, '').slice(0, 100)}...
                  </p>
                  <div className="d-flex gap-2 align-items-center">
                    <Link to={`/blog/${blog.id}`} className="btn btn-sm btn-outline-success">
                      <i className="bi bi-eye"></i> View
                    </Link>
                    {employerId && (
                      <>
                        <button
                          className="btn btn-sm btn-outline-primary"
                          onClick={() => openEditModal(blog)}
                        >
                          <i className="bi bi-pencil"></i> Edit
                        </button>
                        <button
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => handleDeleteBlog(blog.id)}
                          disabled={deletingId === blog.id}
                        >
                          {deletingId === blog.id ? (
                            <span className="spinner-border spinner-border-sm"></span>
                          ) : (
                            <i className="bi bi-trash"></i>
                          )}{' '}
                          Delete
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {isAddOpen && (
        <div className="modal show d-block" style={{ background: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-lg modal-dialog-scrollable">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title d-flex align-items-center gap-2">
                  <i className="bi bi-plus-circle text-success"></i>
                  Add Blog
                </h5>
                <button type="button" className="btn-close" onClick={closeAddModal}></button>
              </div>
              <form onSubmit={handleAddBlog}>
                <div className="modal-body">
                  {editError && <div className="alert alert-danger">{editError}</div>}
                  {editSuccess && <div className="alert alert-success">{editSuccess}</div>}
                  <div className="mb-3">
                    <label className="form-label fw-500">Name *</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Blog title"
                      value={blogForm.name}
                      onChange={(e) => setBlogForm((p) => ({ ...p, name: e.target.value }))}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label fw-500">Link (URL slug)</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="e.g. my-post"
                      value={blogForm.link}
                      onChange={(e) => setBlogForm((p) => ({ ...p, link: e.target.value }))}
                    />
                    <small className="text-muted">Optional. Used in URL.</small>
                  </div>
                  <div className="mb-3">
                    <label className="form-label fw-500">Content *</label>
                    <textarea
                      className="form-control"
                      rows={6}
                      placeholder="Write your blog content here..."
                      value={blogForm.mainContent}
                      onChange={(e) => setBlogForm((p) => ({ ...p, mainContent: e.target.value }))}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label fw-500">Category *</label>
                    <select
                      className="form-select"
                      value={blogForm.categoryId}
                      onChange={(e) => setBlogForm((p) => ({ ...p, categoryId: e.target.value }))}
                      required
                    >
                      <option value="" disabled>Select category</option>
                      {categories.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="mb-3">
                    <label className="form-label fw-500">Tags *</label>
                    {tagError && <div className="text-danger small mb-2">{tagError}</div>}
                    <p className="text-muted small mb-2">Select at least one tag.</p>
                    <div className="d-flex flex-wrap gap-2">
                      {tags.map((t) => (
                        <button
                          key={t.id}
                          type="button"
                          className={`btn btn-sm ${blogForm.tagIds.includes(t.id) ? 'btn-success' : 'btn-outline-secondary'}`}
                          onClick={() => toggleTag(t.id)}
                        >
                          {t.name}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="mb-3">
                    <label className="form-label fw-500">Main Photo *</label>
                    <input
                      type="file"
                      className="form-control"
                      accept="image/*"
                      onChange={(e) => setBlogForm((p) => ({ ...p, mainPhoto: e.target.files?.[0] || null }))}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label fw-500">Additional Photos</label>
                    <input
                      type="file"
                      className="form-control"
                      accept="image/*"
                      multiple
                      onChange={(e) => setBlogForm((p) => ({ ...p, additional: Array.from(e.target.files || []) }))}
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label fw-500">Video (optional)</label>
                    <input
                      type="file"
                      className="form-control"
                      accept="video/*"
                      onChange={(e) => setBlogForm((p) => ({ ...p, video: e.target.files?.[0] || null }))}
                    />
                    <small className="text-muted">MP4, WebM, etc. Max 100MB.</small>
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" onClick={closeAddModal}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-success" disabled={saving}>
                    {saving ? 'Saving...' : 'Create'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {isEditOpen && (
        <div className="modal show d-block" style={{ background: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-lg modal-dialog-scrollable">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title d-flex align-items-center gap-2">
                  <i className="bi bi-pencil-square text-success"></i>
                  Edit Blog
                </h5>
                <button type="button" className="btn-close" onClick={closeEditModal}></button>
              </div>
              <form onSubmit={handleUpdateBlog}>
                <div className="modal-body">
                  {editError && <div className="alert alert-danger">{editError}</div>}
                  {editSuccess && <div className="alert alert-success">{editSuccess}</div>}
                  <div className="mb-3">
                    <label className="form-label fw-500">Name *</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Blog title"
                      value={blogForm.name}
                      onChange={(e) => setBlogForm((p) => ({ ...p, name: e.target.value }))}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label fw-500">Link (URL slug)</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="e.g. my-post"
                      value={blogForm.link}
                      onChange={(e) => setBlogForm((p) => ({ ...p, link: e.target.value }))}
                    />
                    <small className="text-muted">Optional. Used in URL.</small>
                  </div>
                  <div className="mb-3">
                    <label className="form-label fw-500">Content *</label>
                    <textarea
                      className="form-control"
                      rows={6}
                      placeholder="Write your blog content here..."
                      value={blogForm.mainContent}
                      onChange={(e) => setBlogForm((p) => ({ ...p, mainContent: e.target.value }))}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label fw-500">Category *</label>
                    <select
                      className="form-select"
                      value={blogForm.categoryId}
                      onChange={(e) => setBlogForm((p) => ({ ...p, categoryId: e.target.value }))}
                      required
                    >
                      <option value="" disabled>Select category</option>
                      {categories.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="mb-3">
                    <label className="form-label fw-500">Tags *</label>
                    {tagError && <div className="text-danger small mb-2">{tagError}</div>}
                    <p className="text-muted small mb-2">Select at least one tag.</p>
                    <div className="d-flex flex-wrap gap-2">
                      {tags.map((t) => (
                        <button
                          key={t.id}
                          type="button"
                          className={`btn btn-sm ${blogForm.tagIds.includes(t.id) ? 'btn-success' : 'btn-outline-secondary'}`}
                          onClick={() => toggleTag(t.id)}
                        >
                          {t.name}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="mb-4">
                    <label className="form-label fw-600">Main Photo</label>
                    <div className="d-flex flex-wrap align-items-start gap-3">
                      <div className="position-relative rounded-3 overflow-hidden border" style={{ width: '160px', height: '120px', background: '#f0f0f0' }}>
                        {(blogForm.mainPhoto || blogForm.existingMainImage) ? (
                          <img
                            src={blogForm.mainPhoto ? URL.createObjectURL(blogForm.mainPhoto) : imageUrl(blogForm.existingMainImage)}
                            alt="Main"
                            className="w-100 h-100"
                            style={{ objectFit: 'cover' }}
                          />
                        ) : (
                          <div className="w-100 h-100 d-flex align-items-center justify-content-center text-muted">
                            <i className="bi bi-image" style={{ fontSize: '2rem' }}></i>
                          </div>
                        )}
                        <div className="position-absolute bottom-0 start-0 end-0 p-2 d-flex gap-1" style={{ background: 'rgba(0,0,0,0.5)' }}>
                          <label className="btn btn-sm btn-light mb-0">
                            <i className="bi bi-arrow-repeat"></i> Change
                            <input type="file" accept="image/*" className="d-none" onChange={(e) => setBlogForm((p) => ({ ...p, mainPhoto: e.target.files?.[0] || null }))} />
                          </label>
                        </div>
                      </div>
                      <small className="text-muted">Click Change to replace the main photo.</small>
                    </div>
                  </div>
                  <div className="mb-4">
                    <label className="form-label fw-600">Video</label>
                    <div className="d-flex flex-wrap align-items-start gap-3">
                      {blogForm.removeVideo ? (
                        <div className="d-flex align-items-center gap-2 p-3 border rounded-2 bg-light">
                          <span className="text-muted">Video will be removed.</span>
                          <button type="button" className="btn btn-sm btn-outline-success" onClick={() => setBlogForm((p) => ({ ...p, removeVideo: false }))}>
                            Undo
                          </button>
                        </div>
                      ) : (blogForm.existingVideoUrl || blogForm.video) ? (
                        <div className="d-flex flex-column gap-2">
                          <div className="rounded-2 overflow-hidden border" style={{ maxWidth: '280px' }}>
                            <video controls style={{ width: '100%', maxHeight: '160px' }} src={blogForm.video ? URL.createObjectURL(blogForm.video) : (blogForm.existingVideoUrl || '')}>
                              Your browser does not support the video tag.
                            </video>
                          </div>
                          <div className="d-flex gap-2">
                            <label className="btn btn-sm btn-outline-success mb-0">
                              <i className="bi bi-arrow-repeat me-1"></i> Replace
                              <input type="file" accept="video/*" className="d-none" onChange={(e) => setBlogForm((p) => ({ ...p, video: e.target.files?.[0] || null }))} />
                            </label>
                            {blogForm.existingVideoUrl && !blogForm.video && (
                              <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => setBlogForm((p) => ({ ...p, removeVideo: true }))}>
                                Remove video
                              </button>
                            )}
                          </div>
                        </div>
                      ) : (
                        <div className="d-flex flex-column gap-2">
                          <label className="d-flex align-items-center justify-content-center rounded-2 border-2 p-3" style={{ width: '200px', cursor: 'pointer', border: '2px dashed #0d6efd', color: '#0d6efd' }}>
                            <input type="file" accept="video/*" className="d-none" onChange={(e) => setBlogForm((p) => ({ ...p, video: e.target.files?.[0] || null }))} />
                            <i className="bi bi-camera-video me-2"></i> Add video
                          </label>
                          <small className="text-muted">MP4, WebM. Max 100MB.</small>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="mb-3">
                    <label className="form-label fw-600">Additional Photos</label>
                    <div className="d-flex flex-wrap gap-2 mb-2">
                      {(blogForm.existingAdditional || []).filter((item) => !(blogForm.additionalToRemove || []).includes(typeof item === 'object' ? item?.imageName : item)).map((item) => {
                        const imgName = typeof item === 'object' ? (item?.imageName ?? item?.secureUrl) : item;
                        const src = typeof item === 'object' ? (item?.secureUrl ?? item?.imageName) : item;
                        return (
                        <div key={imgName} className="position-relative rounded-2 overflow-hidden border" style={{ width: '80px', height: '80px' }}>
                          <img src={imageUrl(src)} alt="" className="w-100 h-100" style={{ objectFit: 'cover' }} />
                          <button
                            type="button"
                            className="position-absolute top-0 end-0 btn btn-sm btn-danger rounded-0"
                            style={{ padding: '2px 6px' }}
                            onClick={() => removeExistingAdditional(imgName)}
                            title="Remove"
                          >
                            <i className="bi bi-x-lg"></i>
                          </button>
                        </div>
                      );})}
                      {(blogForm.additionalToRemove || []).map((imgName) => {
                        const item = (blogForm.existingAdditional || []).find((i) => (typeof i === 'object' ? i?.imageName : i) === imgName);
                        const src = typeof item === 'object' ? (item?.secureUrl ?? item?.imageName) : imgName;
                        return (
                        <div key={`rem-${imgName}`} className="position-relative rounded-2 overflow-hidden border border-danger opacity-50" style={{ width: '80px', height: '80px' }}>
                          <img src={imageUrl(src)} alt="" className="w-100 h-100" style={{ objectFit: 'cover', filter: 'grayscale(1)' }} />
                          <button
                            type="button"
                            className="position-absolute top-0 end-0 btn btn-sm btn-outline-success rounded-0"
                            style={{ padding: '2px 6px' }}
                            onClick={() => undoRemoveAdditional(imgName)}
                            title="Undo"
                          >
                            <i className="bi bi-arrow-counterclockwise"></i>
                          </button>
                          <div className="position-absolute bottom-0 start-0 end-0 bg-danger text-white text-center small py-1">Removing</div>
                        </div>
                      );})}
                      {(blogForm.additionalNew || []).map((file, idx) => (
                        <div key={`new-${idx}`} className="position-relative rounded-2 overflow-hidden border border-success" style={{ width: '80px', height: '80px' }}>
                          <img src={URL.createObjectURL(file)} alt="" className="w-100 h-100" style={{ objectFit: 'cover' }} />
                          <button
                            type="button"
                            className="position-absolute top-0 end-0 btn btn-sm btn-danger rounded-0"
                            style={{ padding: '2px 6px' }}
                            onClick={() => removeNewAdditional(idx)}
                            title="Remove"
                          >
                            <i className="bi bi-x-lg"></i>
                          </button>
                          <div className="position-absolute bottom-0 start-0 end-0 bg-success text-white text-center small py-1">New</div>
                        </div>
                      ))}
                      <label className="d-flex align-items-center justify-content-center rounded-2 border-2" style={{ width: '80px', height: '80px', cursor: 'pointer', border: '2px dashed #0d6efd', color: '#0d6efd' }}>
                        <input type="file" accept="image/*" multiple className="d-none" onChange={(e) => addNewAdditionalFiles(e.target.files)} />
                        <i className="bi bi-plus-lg me-1"></i> Add
                      </label>
                    </div>
                    <small className="text-muted">Click on X to remove, or Add to upload new photos.</small>
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" onClick={closeEditModal}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-success" disabled={saving}>
                    {saving ? 'Saving...' : 'Update'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyBlogs;
