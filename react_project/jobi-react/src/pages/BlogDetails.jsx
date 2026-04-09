import React, { useEffect, useState, useCallback } from 'react';
import { Link, useParams } from 'react-router-dom';
import { API_BASE } from '../api/config';
import { authFetch } from '../api/api';
import { isAuthenticated, getUserId, isUserAdmin } from '../api/authService';
import { extractApiErrorMessage } from '../api/errorUtils';
import { getProfileImageUrl } from '../utils/mediaUrls';

const SORT_NEWEST_FIRST = 0;
/** Hər parent comment üçün ilk göstərilən reply sayı; "Show more" ilə artır */
const REPLIES_VISIBLE_STEP = 4;

const getCommentVal = (obj, ...keys) => {
  for (const k of keys) {
    const v = obj?.[k];
    if (v != null) return v;
  }
  return null;
};

const BlogDetails = () => {
  const { id } = useParams();
  const [authState, setAuthState] = useState(isAuthenticated());
  const [blog, setBlog] = useState(null);
  const [categories, setCategories] = useState([]);
  const [recentBlogs, setRecentBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [additionalImgIndex, setAdditionalImgIndex] = useState(0);
  const [comments, setComments] = useState([]);
  /** Backend GetCommentsResponseDto.CommentCount — bütün comment + reply (blog üzrə ümumi) */
  const [blogCommentCount, setBlogCommentCount] = useState(0);
  const [commentsLoading, setCommentsLoading] = useState(false);
  const [commentError, setCommentError] = useState('');
  const [newComment, setNewComment] = useState('');
  const [replyToId, setReplyToId] = useState(null);
  const [replyContent, setReplyContent] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [editContent, setEditContent] = useState('');
  const [expandedReplies, setExpandedReplies] = useState({});
  /** parent comment id → bu thread-də göstərilən reply sayı (tam massiv expandedReplies-də) */
  const [repliesVisibleCount, setRepliesVisibleCount] = useState({});

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [blogRes, categoriesRes] = await Promise.all([
          fetch(`${API_BASE}/Blogs/${id}`),
          fetch(`${API_BASE}/BlogCategories`)
        ]);

        if (blogRes.ok) {
          const blogData = await blogRes.json();
          setBlog(blogData);
          setAdditionalImgIndex(0);
        }
        if (categoriesRes.ok) {
          const categoriesData = await categoriesRes.json();
          setCategories(categoriesData);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  useEffect(() => {
    const fetchRecentBlogs = async () => {
      try {
        const params = new URLSearchParams({ page: '1', take: '6', Sort: String(SORT_NEWEST_FIRST) });
        const res = await fetch(`${API_BASE}/Blogs?${params}`);
        if (res.ok) {
          const data = await res.json();
          const items = data.items || data.Items || [];
          const currentId = String(id);
          const others = items.filter((b) => String(b.id) !== currentId).slice(0, 3);
          setRecentBlogs(others);
        }
      } catch (err) {
        console.error("Error fetching recent blogs:", err);
      }
    };
    fetchRecentBlogs();
  }, [id]);

  useEffect(() => {
    const onAuthChange = () => setAuthState(isAuthenticated());
    window.addEventListener('auth-change', onAuthChange);
    return () => window.removeEventListener('auth-change', onAuthChange);
  }, []);

  const blogId = blog?.id ?? blog?.Id ?? id;

  const fetchComments = useCallback(async () => {
    const bid = blog?.id ?? blog?.Id ?? id;
    if (!bid) return;
    setCommentsLoading(true);
    setCommentError('');
    try {
      const res = await fetch(`${API_BASE}/Comments?BlogId=${bid}`);
      if (res.ok) {
        const data = await res.json();
        let list = [];
        let total = null;
        if (Array.isArray(data)) {
          list = data;
        } else if (data && typeof data === 'object') {
          list = data.comments ?? data.Comments ?? data.items ?? data.Items ?? [];
          const rawCount = data.commentCount ?? data.CommentCount;
          if (rawCount != null && Number.isFinite(Number(rawCount))) {
            total = Number(rawCount);
          }
        }
        const safeList = Array.isArray(list) ? list : [];
        setComments(safeList);
        setBlogCommentCount(total != null ? total : safeList.length);
      } else {
        setComments([]);
        setBlogCommentCount(0);
      }
    } catch {
      setComments([]);
      setBlogCommentCount(0);
      setCommentError('Failed to load comments.');
    } finally {
      setCommentsLoading(false);
    }
  }, [id, blog?.id, blog?.Id]);

  useEffect(() => {
    if (blogId) fetchComments();
  }, [blogId, fetchComments]);

  const loadReplies = async (commentId) => {
    if (expandedReplies[commentId]) return;
    try {
      const res = await fetch(`${API_BASE}/Comments/${commentId}`);
      if (res.ok) {
        const full = await res.json();
        const replies = full.replies ?? full.Replies ?? [];
        setExpandedReplies((prev) => ({ ...prev, [commentId]: replies }));
      }
    } catch {
      setCommentError('Failed to load replies.');
    }
  };

  /** Açıq thread-ləri sıfırlamadan GET /Comments/{id} ilə yenilə; reply-də parent avtomatik açıq qalır */
  const refreshReplyThreads = async (prevExpanded, optionalParentCommentId = null) => {
    const ids = new Set(Object.keys(prevExpanded));
    if (optionalParentCommentId != null && optionalParentCommentId !== '') {
      ids.add(String(optionalParentCommentId));
    }
    if (ids.size === 0) {
      setExpandedReplies({});
      return;
    }
    const next = {};
    await Promise.all(
      [...ids].map(async (cidKey) => {
        const idForUrl = Number(cidKey);
        if (!Number.isFinite(idForUrl)) return;
        try {
          const res = await fetch(`${API_BASE}/Comments/${idForUrl}`);
          if (res.ok) {
            const full = await res.json();
            next[cidKey] = full.replies ?? full.Replies ?? [];
          }
        } catch {
          /* silinmiş / xəta — branch atlanır */
        }
      })
    );
    setExpandedReplies(next);
  };

  const postComment = async (content, commentId = null) => {
    const userId = getUserId();
    if (!userId) {
      setCommentError('Please sign in to post a comment.');
      return;
    }
    if (!content?.trim()) {
      setCommentError('Comment cannot be empty.');
      return;
    }
    setSubmitting(true);
    setCommentError('');
    const expandedSnapshot = { ...expandedReplies };
    try {
      const form = new FormData();
      form.append('Content', content.trim());
      form.append('BlogId', blogId || id);
      form.append('UserId', userId);
      if (commentId) form.append('CommentId', commentId);
      const res = await authFetch(`/Comments`, {
        method: 'POST',
        body: form,
      });
      if (!res.ok) {
        const errText = await res.text();
        throw new Error(extractApiErrorMessage(errText, 'Failed to post comment', res.status));
      }
      setNewComment('');
      setReplyToId(null);
      setReplyContent('');
      await fetchComments();
      await refreshReplyThreads(expandedSnapshot, commentId ?? null);
    } catch (err) {
      setCommentError(err instanceof Error ? err.message : 'Failed to post comment.');
    } finally {
      setSubmitting(false);
    }
  };

  const updateComment = async (commentId, content) => {
    if (!content?.trim()) return;
    setSubmitting(true);
    setCommentError('');
    const expandedSnapshot = { ...expandedReplies };
    try {
      const res = await authFetch(`/Comments/${commentId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ Content: content.trim() }),
      });
      if (!res.ok) {
        const errText = await res.text();
        throw new Error(extractApiErrorMessage(errText, 'Failed to update comment', res.status));
      }
      setEditingId(null);
      setEditContent('');
      await fetchComments();
      await refreshReplyThreads(expandedSnapshot, null);
    } catch (err) {
      setCommentError(err instanceof Error ? err.message : 'Failed to update comment.');
    } finally {
      setSubmitting(false);
    }
  };

  const deleteComment = async (commentId) => {
    if (!window.confirm('Delete this comment?')) return;
    setSubmitting(true);
    setCommentError('');
    const expandedSnapshot = { ...expandedReplies };
    try {
      const res = await authFetch(`/Comments/${commentId}`, { method: 'DELETE' });
      if (!res.ok) {
        const errText = await res.text();
        throw new Error(extractApiErrorMessage(errText, 'Failed to delete comment', res.status));
      }
      setEditingId(null);
      await fetchComments();
      await refreshReplyThreads(expandedSnapshot, null);
    } catch (err) {
      setCommentError(err instanceof Error ? err.message : 'Failed to delete comment.');
    } finally {
      setSubmitting(false);
    }
  };

  const formatDate = (d) => {
    if (!d) return '';
    const dt = typeof d === 'string' ? new Date(d) : d;
    return dt.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  };

  const getVal = (obj, ...keys) => getCommentVal(obj, ...keys);

  /** Ana və daxili comment-lərə reply; nested “View replies” ilə eyni API */
  const renderCommentThread = (item, depth = 0) => {
    const cId = getVal(item, 'id', 'Id');
    const cContent = getVal(item, 'content', 'Content');
    const cCreatedAt = getVal(item, 'createdAt', 'CreatedAt');
    const cCreatedByName = getVal(item, 'createdByName', 'CreatedByName');
    const cCreatedBy = getVal(item, 'createdBy', 'CreatedBy');
    const cUserId = getVal(item, 'userId', 'UserId');
    const cSecureUrl = getVal(item, 'secureUrl', 'SecureUrl');
    const replyCount = item.replyCount ?? item.ReplyCount ?? 0;
    const hasReplies = replyCount > 0;
    const replies = expandedReplies[cId] ?? null;
    const isEditing = editingId === cId;
    const canEditDelete = authState && (getUserId() === cUserId || isUserAdmin());
    const isRoot = depth === 0;
    const avatarSize = isRoot ? 50 : Math.max(34, 40 - depth * 2);
    const defaultAvatar = isRoot ? '/images/blog/avatar_01.jpg' : '/images/blog/avatar_02.jpg';

    return (
      <div key={`${cId}-${depth}`} className={`comment d-flex ${isRoot ? 'mb-4' : 'mb-3'}`}>
        <img
          src={getProfileImageUrl(cSecureUrl, defaultAvatar)}
          alt=""
          className="lazy-img rounded-circle flex-shrink-0"
          style={{ width: `${avatarSize}px`, height: `${avatarSize}px`, objectFit: 'cover' }}
          onError={(e) => {
            e.target.src = defaultAvatar;
          }}
        />
        <div className="comment-text flex-grow-1 ms-2 ms-md-3" style={!isRoot ? { paddingLeft: '4px' } : undefined}>
          <div className="name fw-500 tx-dark" style={{ fontSize: isRoot ? undefined : '14px' }}>
            {cCreatedByName || cCreatedBy || 'Anonymous'}
          </div>
          {cCreatedBy && cCreatedByName && (
            <div className="text-muted" style={{ fontSize: isRoot ? '12px' : '11px', marginTop: '2px' }}>
              @{cCreatedBy}
            </div>
          )}
          <div className="date" style={{ fontSize: isRoot ? '13px' : '12px', color: '#6b7280', marginTop: '4px' }}>
            {formatDate(cCreatedAt)}
          </div>
          {isEditing ? (
            <div className="mt-2">
              <textarea
                value={editContent}
                onChange={(e) => setEditContent(e.target.value)}
                rows={isRoot ? 3 : 2}
                className="form-control mb-2"
                style={{ borderRadius: '10px', border: '1px solid rgba(16, 185, 129, 0.2)' }}
                placeholder="Edit comment..."
              />
              <div className="d-flex gap-2">
                <button
                  type="button"
                  className="btn btn-sm btn-success"
                  onClick={() => updateComment(cId, editContent)}
                  disabled={submitting || !editContent?.trim()}
                >
                  Save
                </button>
                <button
                  type="button"
                  className="btn btn-sm btn-outline-secondary"
                  onClick={() => {
                    setEditingId(null);
                    setEditContent('');
                  }}
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <>
              <p className={isRoot ? 'mb-2' : 'mb-1'} style={{ fontSize: isRoot ? '15px' : '14px' }}>
                {cContent}
              </p>
              <div className="d-flex gap-3 align-items-center flex-wrap">
                {authState && (
                  <button
                    type="button"
                    className="reply-btn fw-500 tran3s border-0 bg-transparent p-0"
                    style={{ color: '#059669', fontSize: isRoot ? '14px' : '13px' }}
                    onClick={() => {
                      setReplyToId(replyToId === cId ? null : cId);
                      setReplyContent('');
                    }}
                  >
                    Reply
                  </button>
                )}
                {canEditDelete && (
                  <>
                    <button
                      type="button"
                      className="border-0 bg-transparent p-0"
                      style={{ color: '#6b7280', fontSize: isRoot ? '14px' : '13px' }}
                      onClick={() => {
                        setEditingId(cId);
                        setEditContent(cContent);
                      }}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="border-0 bg-transparent p-0"
                      style={{ color: '#dc2626', fontSize: isRoot ? '14px' : '13px' }}
                      onClick={() => deleteComment(cId)}
                    >
                      Delete
                    </button>
                  </>
                )}
              </div>
            </>
          )}
          {replyToId === cId && (
            <div className="mt-3 ps-3 border-start" style={{ borderColor: 'rgba(16, 185, 129, 0.3)' }}>
              <textarea
                value={replyContent}
                onChange={(e) => setReplyContent(e.target.value)}
                rows={2}
                className="form-control mb-2"
                style={{ borderRadius: '10px', border: '1px solid rgba(16, 185, 129, 0.2)' }}
                placeholder="Write a reply..."
              />
              <div className="d-flex gap-2">
                <button
                  type="button"
                  className="btn btn-sm btn-success"
                  onClick={() => postComment(replyContent, cId)}
                  disabled={submitting || !replyContent?.trim()}
                >
                  Reply
                </button>
                <button
                  type="button"
                  className="btn btn-sm btn-outline-secondary"
                  onClick={() => {
                    setReplyToId(null);
                    setReplyContent('');
                  }}
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
          {hasReplies && (
            <div className="mt-3" style={{ marginLeft: isRoot ? '12px' : '8px' }}>
              {replies === null ? (
                <button type="button" className="btn btn-sm btn-outline-success" onClick={() => loadReplies(cId)}>
                  View replies
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-secondary mb-2"
                    onClick={() => {
                      setExpandedReplies((prev) => {
                        const next = { ...prev };
                        delete next[cId];
                        return next;
                      });
                      setRepliesVisibleCount((prev) => {
                        const next = { ...prev };
                        delete next[cId];
                        return next;
                      });
                    }}
                  >
                    Hide replies
                  </button>
                  {(() => {
                    const parentKey = String(cId);
                    const totalLoaded = Array.isArray(replies) ? replies.length : 0;
                    const visible =
                      repliesVisibleCount[parentKey] != null
                        ? Math.min(repliesVisibleCount[parentKey], totalLoaded)
                        : Math.min(REPLIES_VISIBLE_STEP, totalLoaded);
                    const slice = Array.isArray(replies) ? replies.slice(0, visible) : [];
                    const canShowMore = totalLoaded > visible;
                    return (
                  <div className="border-start ps-3 mt-2" style={{ borderColor: 'rgba(16, 185, 129, 0.25)' }}>
                    {slice.map((child) => renderCommentThread(child, depth + 1))}
                    {canShowMore && (
                      <button
                        type="button"
                        className="btn btn-sm btn-link text-success text-decoration-none p-0 mt-2 d-block"
                        style={{ fontSize: '13px' }}
                        onClick={() =>
                          setRepliesVisibleCount((prev) => ({
                            ...prev,
                            [parentKey]: visible + REPLIES_VISIBLE_STEP,
                          }))
                        }
                      >
                        Show more
                      </button>
                    )}
                  </div>
                    );
                  })()}
                </>
              )}
            </div>
          )}
        </div>
      </div>
    );
  };

  if (loading) {
    return (
      <>
        <div className="main-page-wrapper">
          <div className="inner-banner-one position-relative">
            <div className="container-fluid px-xxl-5 px-xl-4" style={{ maxWidth: '1600px', margin: '0 auto' }}>
              <div className="position-relative">
                <div className="row">
                  <div className="col-xl-7 m-auto text-center">
                    <div className="title-two">
                      <h2 className="text-white mb-3" style={{ letterSpacing: '-0.02em', fontWeight: 700 }}>Blog</h2>
                    </div>
                    <p className="text-lg text-white mt-30 lg-mt-20 mb-0" style={{ opacity: 0.95 }}>Read our blog from top talents</p>
                  </div>
                </div>
              </div>
            </div>
            <img src="/images/shape/shape_02.svg" alt="" className="lazy-img shapes shape_01" />
            <img src="/images/shape/shape_03.svg" alt="" className="lazy-img shapes shape_02" />
          </div>
          <section className="position-relative pt-100 lg-pt-80 pb-100 lg-pb-70" style={{ background: 'linear-gradient(180deg, #f8fdf9 0%, #f0faf4 35%, #fcfefc 100%)' }}>
            <div className="container text-center py-5">
              <div className="spinner-border" role="status" style={{ width: '2.5rem', height: '2.5rem', color: '#059669', borderWidth: '3px' }}>
                <span className="visually-hidden">Loading...</span>
              </div>
              <p className="text-muted mt-3 mb-0" style={{ fontSize: '15px' }}>Loading post...</p>
            </div>
          </section>
        </div>
      </>
    );
  }

  if (!blog) {
    return (
      <>
        <div className="main-page-wrapper">
          <div className="inner-banner-one position-relative">
            <div className="container-fluid px-xxl-5 px-xl-4" style={{ maxWidth: '1600px', margin: '0 auto' }}>
              <div className="position-relative">
                <div className="row">
                  <div className="col-xl-7 m-auto text-center">
                    <div className="title-two">
                      <h2 className="text-white mb-3" style={{ letterSpacing: '-0.02em', fontWeight: 700 }}>Blog</h2>
                    </div>
                    <p className="text-lg text-white mt-30 lg-mt-20 mb-0" style={{ opacity: 0.95 }}>Read our blog from top talents</p>
                  </div>
                </div>
              </div>
            </div>
            <img src="/images/shape/shape_02.svg" alt="" className="lazy-img shapes shape_01" />
            <img src="/images/shape/shape_03.svg" alt="" className="lazy-img shapes shape_02" />
          </div>
          <section className="position-relative pt-100 lg-pt-80 pb-100 lg-pb-70" style={{ background: 'linear-gradient(180deg, #f8fdf9 0%, #f0faf4 35%, #fcfefc 100%)' }}>
            <div className="container text-center py-5">
              <div className="rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{ width: '80px', height: '80px', background: 'rgba(16, 185, 129, 0.1)', color: '#059669' }}>
                <i className="bi bi-journal-x fs-1" />
              </div>
              <h4 className="fw-600 text-dark mb-2">Blog not found</h4>
              <p className="text-muted mb-0" style={{ fontSize: '15px' }}>The post may have been removed or the link is incorrect.</p>
              <Link to="/blog" className="btn btn-success mt-3" style={{ backgroundColor: '#059669', borderColor: '#059669' }}>Back to Blog</Link>
            </div>
          </section>
        </div>
      </>
    );
  }

  return (
    <>
      <div className="main-page-wrapper">
      <div className="inner-banner-one position-relative">
        <div className="container-fluid px-xxl-5 px-xl-4" style={{ maxWidth: '1600px', margin: '0 auto' }}>
          <div className="position-relative">
            <div className="row">
              <div className="col-xl-7 m-auto text-center">
                <div className="title-two">
                  <h2 className="text-white mb-3" style={{ letterSpacing: '-0.02em', fontWeight: 700 }}>Blog</h2>
                </div>
                <p className="text-lg text-white mt-30 lg-mt-20 mb-0" style={{ opacity: 0.95, maxWidth: '420px', margin: '0 auto' }}>
                  Read our blog from top talents
                </p>
              </div>
            </div>
          </div>
        </div>
        <img src="/images/shape/shape_02.svg" alt="" className="lazy-img shapes shape_01" />
        <img src="/images/shape/shape_03.svg" alt="" className="lazy-img shapes shape_02" />
      </div>

      <section className="blog-section position-relative pt-100 lg-pt-80 pb-100 lg-pb-80" style={{ background: 'linear-gradient(180deg, #f8fdf9 0%, #f0faf4 35%, #fcfefc 100%)' }}>
        <div className="container">
          <div className="border-bottom pb-160 xl-pb-130 lg-pb-80" style={{ borderColor: 'rgba(16, 185, 129, 0.15)' }}>
            <div className="row">
              <div className="col-lg-8">
                <div className="blog-details-page pe-xxl-5 me-xxl-3">
                  <article className="blog-details-meta">
                    <div className="blog-pubish-date" style={{ fontSize: '18px', color: '#6b7280' }}>{new Date(blog.createdAt).toDateString()} · By <span style={{ color: '#059669' }}>{blog.createdBy}</span></div>
                    <h2 className="blog-heading" style={{ fontSize: '28px', fontWeight: 700, color: '#111827', marginTop: '8px' }}>{blog.name}</h2>
                    {(() => {
                      const images = blog.images || blog.Images || [];
                      const mainImgObj = images.find((i) => i.isPrimary) || images[0];
                      const getImgSrc = (img) => {
                        if (!img) return null;
                        const url = typeof img === 'object' ? (img.secureUrl ?? img.SecureUrl ?? img.imageName ?? img.ImageName) : img;
                        if (!url) return null;
                        if (String(url).startsWith('http')) return url;
                        return `${API_BASE}/assets/images/blog/${url}`;
                      };
                      const mainImg = getImgSrc(mainImgObj) || getImgSrc(blog.mainImage ?? blog.MainImage) || '/images/blog/blog_img_32.jpg';
                      const additionalImgs = mainImgObj ? images.filter((i) => i !== mainImgObj) : images.slice(1);
                      const videoUrl = blog.videoUrl ?? blog.VideoUrl;
                      return (
                        <>
                    <div className="blog-main-image img-meta mb-15 rounded-3 overflow-hidden d-flex justify-content-center">
                      <img src={mainImg} alt={blog.name || 'Blog'} className="lazy-img blog-image" onError={(e) => { e.target.src = '/images/blog/blog_img_32.jpg'; }} />
                    </div>
                    {additionalImgs.length > 0 && (
                      <div className="additional-images mb-4">
                        <h4 className="mb-3" style={{ fontSize: '1.1rem', fontWeight: 600, color: '#0f766e' }}>Additional images</h4>
                        <div className="blog-additional-image position-relative rounded-3 overflow-hidden d-flex justify-content-center">
                          <img
                            src={getImgSrc(additionalImgs[additionalImgIndex]) || '/images/blog/blog_img_32.jpg'}
                            alt={`${blog.name || 'Blog'} - ${additionalImgIndex + 1}`}
                            className="lazy-img blog-image"
                            onError={(e) => { e.target.src = '/images/blog/blog_img_32.jpg'; }}
                          />
                          {additionalImgs.length > 1 && (
                            <>
                              <button
                                type="button"
                                className="position-absolute top-50 start-0 translate-middle-y btn btn-light rounded-circle shadow-sm border-0 d-flex align-items-center justify-content-center"
                                style={{ width: '44px', height: '44px', left: '12px', zIndex: 2 }}
                                onClick={() => setAdditionalImgIndex((i) => (i <= 0 ? additionalImgs.length - 1 : i - 1))}
                                aria-label="Previous"
                              >
                                <i className="bi bi-chevron-left fs-4"></i>
                              </button>
                              <button
                                type="button"
                                className="position-absolute top-50 end-0 translate-middle-y btn btn-light rounded-circle shadow-sm border-0 d-flex align-items-center justify-content-center"
                                style={{ width: '44px', height: '44px', right: '12px', zIndex: 2 }}
                                onClick={() => setAdditionalImgIndex((i) => (i >= additionalImgs.length - 1 ? 0 : i + 1))}
                                aria-label="Next"
                              >
                                <i className="bi bi-chevron-right fs-4"></i>
                              </button>
                              <div className="position-absolute bottom-0 start-0 end-0 text-center py-2" style={{ background: 'linear-gradient(transparent, rgba(0,0,0,0.5))', color: '#fff', fontSize: '14px' }}>
                                {additionalImgIndex + 1} / {additionalImgs.length}
                              </div>
                            </>
                          )}
                        </div>
                      </div>
                    )}
                    {videoUrl && (
                      <div className="blog-video mb-15 rounded-3 overflow-hidden" style={{ width: '100%', maxWidth: '560px', height: '315px', margin: '0 auto' }}>
                        <video controls className="w-100 h-100" style={{ objectFit: 'contain' }} src={String(videoUrl).startsWith('http') ? videoUrl : `${API_BASE}/assets/videos/${videoUrl}`}>
                          Your browser does not support the video tag.
                        </video>
                      </div>
                    )}
                        </>
                      );
                    })()}
                    {(() => {
                      const content = blog.mainContent || blog.MainContent;
                      if (content && content !== 'string' && content.trim() !== '') {
                        return <div className="blog-content" dangerouslySetInnerHTML={{ __html: content }} />;
                      }
                      return null;
                    })()}

                    {(blog.link || blog.Link) && (
                      <p className="mt-4 mb-0" style={{ fontSize: '20px', color: '#6b7280' }}>
                        Link: <a href={(blog.link || blog.Link).startsWith('http') ? (blog.link || blog.Link) : `/blog/${blog.link || blog.Link}`} target="_blank" rel="noopener noreferrer" style={{ color: '#059669' }}>{blog.link || blog.Link}</a>
                      </p>
                    )}
                    
                    <div className="bottom-widget border-bottom d-sm-flex align-items-center justify-content-between" style={{ borderColor: 'rgba(16, 185, 129, 0.15)', paddingBottom: '24px' }}>
                      <ul className="d-flex tags style-none pb-20 mb-0 flex-wrap gap-2 align-items-center" style={{ fontSize: '19px' }}>
                        <li className="fw-500" style={{ color: '#6b7280' }}>Category:</li>
                        <li>
                          {(() => {
                            const category = blog.getCategory || blog.GetCategory;
                            if (category && category.name) {
                              return (
                                <Link to={`/blog?categoryId=${category.id}`} style={{ color: '#059669' }}>{category.name}</Link>
                              );
                            }
                            if (blog.categoryId && categories.length > 0) {
                              const foundCategory = categories.find(cat => cat.id === blog.categoryId || cat.id === blog.CategoryId);
                              if (foundCategory && foundCategory.name) {
                                return (
                                  <Link to={`/blog?categoryId=${foundCategory.id}`} style={{ color: '#059669' }}>{foundCategory.name}</Link>
                                );
                              }
                            }
                            return null;
                          })()}
                        </li>
                      </ul>
                      {typeof window !== 'undefined' && localStorage.getItem('isAuthenticated') === 'true' && (
                        <ul className="d-flex share-icon align-items-center style-none pb-20 mb-0">
                          <li className="fw-500 me-2" style={{ color: '#6b7280' }}>Share:</li>
                          <li><a href="#" style={{ color: '#059669' }}><i className="bi bi-google"></i></a></li>
                          <li><a href="#" style={{ color: '#059669' }}><i className="bi bi-twitter"></i></a></li>
                          <li><a href="#" style={{ color: '#059669' }}><i className="bi bi-instagram"></i></a></li>
                        </ul>
                      )}
                    </div>
                  </article>

                  <div className="blog-comment-area">
                    <h3 className="blog-inner-title pb-15" style={{ fontSize: '1.25rem', fontWeight: 600, color: '#0f766e' }}>
                      {blogCommentCount} Comment{blogCommentCount !== 1 ? 's' : ''}
                    </h3>
                    {commentError && (
                      <div className="alert alert-danger py-2 mb-3" style={{ fontSize: '14px' }} role="alert">
                        {commentError}
                      </div>
                    )}
                    {commentsLoading ? (
                      <div className="text-center py-4">
                        <div className="spinner-border spinner-border-sm text-success" role="status">
                          <span className="visually-hidden">Loading...</span>
                        </div>
                        <p className="text-muted small mt-2 mb-0">Loading comments...</p>
                      </div>
                    ) : comments.length === 0 ? (
                      <p className="text-muted mb-0" style={{ fontSize: '15px' }}>No comments yet. Be the first to comment!</p>
                    ) : (
                      comments.map((c) => renderCommentThread(c, 0))
                    )}
                  </div>

                  <div className="blog-comment-form mt-4">
                    <h3 className="blog-inner-title" style={{ fontSize: '1.25rem', fontWeight: 600, color: '#0f766e' }}>Leave A Comment</h3>
                    {authState ? (
                      <form className="mt-30" onSubmit={(e) => { e.preventDefault(); postComment(newComment); }}>
                        <div className="input-wrapper mb-30">
                          <textarea
                            value={newComment}
                            onChange={(e) => setNewComment(e.target.value)}
                            placeholder="Your Comment"
                            rows={4}
                            className="form-control"
                            style={{ borderRadius: '10px', border: '1px solid rgba(16, 185, 129, 0.2)' }}
                          />
                        </div>
                        <button type="submit" className="btn-ten fw-500 text-white text-center pe-5 ps-5 tran3s" style={{ backgroundColor: '#059669', borderColor: '#059669', borderRadius: '10px' }} disabled={submitting || !newComment?.trim()}>
                          {submitting ? 'Posting...' : 'Post Comment'}
                        </button>
                      </form>
                    ) : (
                      <p style={{ color: '#6b7280', fontSize: '15px' }} className="mt-3 mb-0">
                        <Link to="/login" className="text-decoration-underline" style={{ color: '#059669' }}>Sign in</Link> to post your comment or{' '}
                        <Link to="/signup" className="text-decoration-underline" style={{ color: '#059669' }}>sign up</Link> if you don&apos;t have an account.
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <div className="col-lg-4">
                <div className="blog-sidebar ps-xl-4 md-mt-60">
                  <div className="category-list mb-60 lg-mb-40">
                    <h3 className="sidebar-title mb-2" style={{ fontSize: '1.1rem', fontWeight: 600, color: '#0f766e' }}>Category</h3>
                    <div className="mb-3" style={{ width: '100%', borderBottom: '2px solid rgba(16, 185, 129, 0.3)', height: 0 }} aria-hidden="true" />
                    <ul className="style-none ps-0 mb-0">
                      <li>
                        <Link to="/blog" style={{ color: '#374151' }}>All Categories</Link>
                      </li>
                      {categories.map((category) => (
                        <li key={category.id}>
                          <Link to={`/blog?categoryId=${category.id}`} style={{ color: '#374151' }}>
                            {category.name || 'Unnamed'} <span className="float-end" style={{ color: '#6b7280' }}>({category.blogCount ?? 0})</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="sidebar-recent-news mb-60 lg-mb-40">
                    <h4 className="sidebar-title" style={{ fontSize: '1.1rem', fontWeight: 600, color: '#0f766e' }}>Recent News</h4>
                    {recentBlogs.length > 0 ? recentBlogs.map((item, index) => (
                      <div
                        key={item.id}
                        className="news-block d-flex align-items-center pt-20 pb-20 border-top"
                        style={{ borderColor: 'rgba(16, 185, 129, 0.15)', borderBottom: index === recentBlogs.length - 1 ? '1px solid rgba(16, 185, 129, 0.15)' : undefined }}
                      >
                        <div className="rounded-3 overflow-hidden flex-shrink-0" style={{ width: '80px', height: '80px', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
                          <img
                            src={(() => {
                              const u = item.imageSecureUrl ?? item.image;
                              if (!u) return '/images/blog/blog_img_15.jpg';
                              return String(u).startsWith('http') ? u : `${API_BASE}/assets/images/blog/${u}`;
                            })()}
                            alt={item.name || 'Blog'}
                            className="lazy-img w-100 h-100"
                            style={{ objectFit: 'cover', objectPosition: 'center' }}
                            onError={(e) => { e.target.src = '/images/blog/blog_img_15.jpg'; }}
                          />
                        </div>
                        <div className="post ps-4">
                          <h4 className="mb-5" style={{ fontSize: '1rem' }}>
                            <Link to={`/blog/${item.id}`} className="title tran3s" style={{ color: '#111827' }}>{item.name}</Link>
                          </h4>
                          <div className="date" style={{ fontSize: '13px', color: '#6b7280' }}>{item.createdAt ? new Date(item.createdAt).toDateString() : ''}</div>
                        </div>
                      </div>
                    )) : (
                      <p className="text-muted mb-0 pt-3" style={{ fontSize: '14px' }}>No other posts yet.</p>
                    )}
                  </div>
                  <div className="sidebar-keyword">
                    <h4 className="sidebar-title" style={{ fontSize: '1.1rem', fontWeight: 600, color: '#0f766e' }}>Keywords</h4>
                    <ul className="style-none d-flex flex-wrap gap-2">
                      {blog.getTags && blog.getTags.length > 0 ? (
                        blog.getTags.map((tag, index) => (
                          <li key={index}><Link to="/blog" className="rounded-pill px-3 py-1" style={{ fontSize: '14px', backgroundColor: 'rgba(16, 185, 129, 0.1)', color: '#047857' }}>{tag.name}</Link></li>
                        ))
                      ) : (
                        <li><span className="rounded-pill px-3 py-1 text-muted" style={{ fontSize: '14px' }}>No tags</span></li>
                      )}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {!authState && (
      <section className="job-portal-intro">
        <div className="container">
          <div className="wrapper bottom-border top-border pt-65 md-pt-50 pb-65 md-pb-50">
            <div className="row align-items-center">
              <div className="col-lg-7">
                <div className="text-center text-lg-start">
                  <h2>Most complete job portal.</h2>
                  <p className="text-md m0 md-pb-20">Signup and start find your job or talents.</p>
                </div>
              </div>
              <div className="col-lg-5">
                <ul className="btn-group style-none d-flex flex-wrap justify-content-center justify-content-lg-end">
                  <li className="me-2"><Link to="/jobs" className="btn-three">Looking for job?</Link></li>
                  <li className="ms-2"><Link to="/signup" className="btn-four">Post a job</Link></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
      )}
      </div>
    </>
  );
};

export default BlogDetails;
