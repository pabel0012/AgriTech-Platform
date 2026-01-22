import React, { useState, useEffect, useRef } from 'react';
import { FiSend, FiHeart, FiMessageCircle, FiTrash2, FiUser, FiChevronDown, FiChevronUp, FiCornerDownRight } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import SockJS from 'sockjs-client';
import StompClient from 'stompjs';

const API_BASE_URL = 'http://localhost:8080/api/community';
const WS_URL = 'http://localhost:8080/ws-community';

const CommunityPage = () => {
  const { user } = useAuth();
  const [posts, setPosts] = useState([]);
  const [postContent, setPostContent] = useState('');
  const [replyContent, setReplyContent] = useState({});
  const [expandedPosts, setExpandedPosts] = useState({});
  const [replyingTo, setReplyingTo] = useState(null);
  const [mainReplyFocused, setMainReplyFocused] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedProfile, setSelectedProfile] = useState(null);
  const wsRef = useRef(null);
  const stompClientRef = useRef(null);

  // Fetch all posts from backend
  const fetchPosts = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_BASE_URL}/posts`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      setPosts(data);
      setError(null);
    } catch (err) {
      console.error('❌ Error fetching posts:', err);
      setError(err.message || 'Failed to fetch posts');
      setPosts([]);
    } finally {
      setLoading(false);
    }
  };

  // Initialize WebSocket STOMP connection
  const initializeWebSocket = () => {
    if (stompClientRef.current?.connected) return;

    const socket = new SockJS(WS_URL);
    const client = StompClient.over(socket);

    client.connect({}, () => {
      console.log('✅ WebSocket connected!');
      
      // Subscribe to post broadcasts
      client.subscribe('/topic/community/posts', (message) => {
        console.log('📢 New post received:', message.body);
        fetchPosts(); // Refresh posts
      });

      // Subscribe to reply broadcasts
      client.subscribe('/topic/community/replies/*', (message) => {
        console.log('💬 New reply received:', message.body);
        fetchPosts(); // Refresh posts
      });

      // Subscribe to like events
      client.subscribe('/topic/community/likes', (message) => {
        console.log('❤️ Like event received:', message.body);
        fetchPosts(); // Refresh posts
      });
    }, (error) => {
      console.error('❌ WebSocket connection error:', error);
    });

    stompClientRef.current = client;
  };

  // Initialize: Fetch posts and setup WebSocket
  useEffect(() => {
    if (!user) return;

    console.log('✅ Community initialized for:', user?.fullName || user?.name || user?.email);
    
    fetchPosts();
    initializeWebSocket();

    // Cleanup on unmount
    return () => {
      if (stompClientRef.current?.connected) {
        stompClientRef.current.disconnect(() => {
          console.log('🔌 WebSocket disconnected');
        });
      }
    };
  }, [user]);

  const handlePostSubmit = async (e) => {
    e.preventDefault();

    if (!postContent.trim()) {
      alert('Please write something to post');
      return;
    }

    if (!user) {
      alert('Please login to post');
      return;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/posts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          authorName: user.fullName || user.name || user.email,
          authorEmail: user.email,
          authorRole: user.role || 'FARMER',
          authorAvatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(user.fullName || user.name || user.email)}`,
          content: postContent
        })
      });

      if (!response.ok) throw new Error('Failed to create post');
      
      console.log('✅ Post created successfully');
      setPostContent('');
      
      // Broadcast via WebSocket
      if (stompClientRef.current?.connected) {
        stompClientRef.current.send('/app/community/post', {}, JSON.stringify({
          authorName: user.fullName || user.name || user.email,
          content: postContent
        }));
      }
      
      fetchPosts(); // Refresh posts
    } catch (err) {
      console.error('❌ Error creating post:', err);
      alert('Failed to create post. Please try again.');
    }
  };

  // Recursive component to render nested replies - memoized to prevent recreation
  const NestedReply = React.memo(({ reply, postId, parentReplyId, depth = 0 }) => {
    const replyKey = `${postId}-${reply.id}`;
    const isReplying = replyingTo?.replyId === reply.id && replyingTo?.postId === postId;

    return (
      <div key={reply.id} className={`bg-white p-3 rounded border-l-2 border-purple-400 ${depth > 0 ? 'ml-6 mt-2' : ''}`}>
        <div className="flex items-start justify-between mb-2">
          <div className="flex items-center gap-2 flex-1 cursor-pointer" onClick={() => setSelectedProfile({ name: reply.authorName, email: reply.authorEmail, avatar: reply.authorAvatar, role: reply.authorRole })}>
            <img src={reply.authorAvatar} alt={reply.authorName} className="w-8 h-8 rounded-full hover:ring-2 hover:ring-blue-400 transition" />
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <p className="font-semibold text-sm text-gray-800 hover:text-blue-600 transition">{reply.authorName}</p>
                <span className={`px-2 py-0.5 rounded-full text-xs font-bold border ${getRoleBadgeColor(reply.authorRole)}`}>
                  {getRoleLabel(reply.authorRole)}
                </span>
              </div>
              <p className="text-xs text-gray-500">{formatTime(reply.timestamp)}</p>
            </div>
          </div>

          {(user?.email === reply.authorEmail || user?.role === 'ADMIN') && (
            <button
              onClick={() => handleDeleteReply(postId, reply.id)}
              className="text-red-600 hover:text-red-800 hover:bg-red-50 p-1 rounded transition"
              title="Delete reply"
            >
              <FiTrash2 size={16} />
            </button>
          )}
        </div>

        <p className="text-sm text-gray-700 mb-2 whitespace-pre-wrap">{reply.content}</p>

        <div className="flex items-center gap-3 mb-2">
          <div className="relative group">
            <button
              onClick={() => handleLikeReply(postId, reply.id)}
              className={`flex items-center gap-1 text-xs transition ${
                reply.likedByEmails?.includes(user?.email)
                  ? 'text-red-600'
                  : 'text-gray-600 hover:text-red-600'
              }`}
              title={getLikedByText(reply.likedByEmails)}
            >
              <FiHeart size={14} fill={reply.likedByEmails?.includes(user?.email) ? 'currentColor' : 'none'} />
              <span className="font-semibold">{reply.likedByEmails?.length || 0}</span>
            </button>
            {reply.likedByEmails?.length > 0 && (
              <div className="absolute bottom-full left-0 mb-2 bg-gray-800 text-white text-xs rounded py-1 px-2 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                {getLikedByText(reply.likedByEmails)}
              </div>
            )}
          </div>

          <button
            onClick={() => setReplyingTo({ postId, replyId: reply.id })}
            className="flex items-center gap-1 text-xs text-gray-600 hover:text-blue-600 transition"
          >
            <FiCornerDownRight size={14} />
            Reply
          </button>
        </div>

        {/* Nested reply form - Smooth animation */}
        {isReplying && (
          <div className="flex gap-2 mt-3 pt-3 border-t transition-all duration-200">
            <img src={user.avatar || `https://i.pravatar.cc/150?u=${user.email}`} alt={user.fullName} className="w-8 h-8 rounded-full" />
            <div className="flex-1 flex gap-2">
              <input
                autoFocus
                type="text"
                placeholder={`Reply to ${reply.authorName}...`}
                value={replyContent[replyKey] || ''}
                onChange={(e) => {
                  setReplyContent(prev => ({ ...prev, [replyKey]: e.target.value }));
                }}
                onKeyPress={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleReplySubmit(postId, reply.id);
                  }
                }}
                className="flex-1 p-2 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none text-sm transition-colors"
              />
              <button
                onClick={() => handleReplySubmit(postId, reply.id)}
                className="px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 active:scale-95 transition-all flex items-center gap-1 font-semibold"
              >
                <FiSend size={14} />
                Send
              </button>
              <button
                onClick={() => setReplyingTo(null)}
                className="px-3 py-2 bg-gray-300 text-gray-800 rounded-lg hover:bg-gray-400 active:scale-95 transition-all"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Render nested replies recursively */}
        {reply.nestedReplies && reply.nestedReplies.length > 0 && (
          <div className="mt-3 space-y-2">
            {reply.nestedReplies.map(nestedReply => (
              <NestedReply
                key={nestedReply.id}
                reply={nestedReply}
                postId={postId}
                parentReplyId={reply.id}
                depth={depth + 1}
              />
            ))}
          </div>
        )}
      </div>
    );
  });

  const handleReplySubmit = async (postId, replyingToId = null) => {
    const replyKey = replyingToId ? `${postId}-${replyingToId}` : postId;
    const reply = replyContent[replyKey]?.trim();

    if (!reply) {
      return;
    }

    try {
      let url = `${API_BASE_URL}/posts/${postId}/replies`;
      if (replyingToId) {
        url = `${API_BASE_URL}/posts/${postId}/replies/${replyingToId}/nested`;
      }

      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          authorName: user.fullName || user.name || user.email,
          authorEmail: user.email,
          authorRole: user.role || 'FARMER',
          authorAvatar: `https://ui-avatars.com/api/?name=${(user.fullName || user.name || user.email).substring(0, 20)}`,
          content: reply
        })
      });

      if (!response.ok) throw new Error('Failed to add reply');

      console.log('✅ Reply added');
      
      // Clear the input
      const newReplyContent = { ...replyContent };
      delete newReplyContent[replyKey];
      setReplyContent(newReplyContent);
      setReplyingTo(null);
      setMainReplyFocused(null);

      // Broadcast via WebSocket
      if (stompClientRef.current?.connected) {
        stompClientRef.current.send(`/app/community/reply/${postId}`, {}, JSON.stringify({
          authorName: user.fullName || user.name || user.email,
          content: reply,
          parentReplyId: replyingToId
        }));
      }

      fetchPosts(); // Refresh posts
    } catch (err) {
      console.error('❌ Error adding reply:', err);
      alert('Failed to add reply. Please try again.');
    }
  };

  const handleLikePost = async (postId) => {
    try {
      const post = posts.find(p => p.id === postId);
      const isLiked = post?.likedByEmails?.includes(user?.email);
      
      const url = isLiked 
        ? `${API_BASE_URL}/posts/${postId}/unlike?email=${encodeURIComponent(user.email)}`
        : `${API_BASE_URL}/posts/${postId}/like?email=${encodeURIComponent(user.email)}`;

      const response = await fetch(url, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' }
      });

      if (!response.ok) throw new Error('Failed to update like status');

      // Broadcast via WebSocket
      if (stompClientRef.current?.connected) {
        stompClientRef.current.send(`/app/community/${isLiked ? 'unlike-post' : 'like-post'}`, {}, JSON.stringify({
          postId,
          userEmail: user.email,
          action: isLiked ? 'unlike' : 'like'
        }));
      }

      fetchPosts(); // Refresh posts
    } catch (err) {
      console.error('❌ Error updating like:', err);
    }
  };

  const handleLikeReply = async (postId, replyId) => {
    try {
      const isLiked = findReplyInPost(postId, replyId)?.likedByEmails?.includes(user?.email);
      
      const url = isLiked 
        ? `${API_BASE_URL}/replies/${replyId}/unlike?email=${encodeURIComponent(user.email)}`
        : `${API_BASE_URL}/replies/${replyId}/like?email=${encodeURIComponent(user.email)}`;

      const response = await fetch(url, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' }
      });

      if (!response.ok) throw new Error('Failed to update like status');

      // Broadcast via WebSocket
      if (stompClientRef.current?.connected) {
        stompClientRef.current.send('/app/community/like-post', {}, JSON.stringify({
          postId,
          replyId,
          userEmail: user.email,
          action: isLiked ? 'unlike' : 'like'
        }));
      }

      fetchPosts(); // Refresh posts
    } catch (err) {
      console.error('❌ Error updating reply like:', err);
    }
  };

  // Helper to find reply in nested structure
  const findReplyInPost = (postId, replyId, replies = null) => {
    const post = posts.find(p => p.id === postId);
    if (!post) return null;
    
    const searchReplies = replies || post.replies || [];
    for (let reply of searchReplies) {
      if (reply.id === replyId) return reply;
      if (reply.nestedReplies?.length) {
        const found = findReplyInPost(postId, replyId, reply.nestedReplies);
        if (found) return found;
      }
    }
    return null;
  };

  const getLikedByText = (likedByEmails) => {
    if (!likedByEmails || likedByEmails.length === 0) return 'No one liked this yet';
    
    const names = likedByEmails.map(email => {
      const name = email.split('@')[0]; // Get username from email
      return name.charAt(0).toUpperCase() + name.slice(1);
    });
    
    if (names.length === 1) return `${names[0]} loved this`;
    if (names.length === 2) return `${names[0]} and ${names[1]} loved this`;
    
    return `${names.slice(0, 2).join(', ')} and ${names.length - 2} others loved this`;
  };

  const handleDeletePost = async (postId) => {
    if (!window.confirm('Are you sure you want to delete this post?')) return;

    try {
      const response = await fetch(`${API_BASE_URL}/posts/${postId}`, {
        method: 'DELETE'
      });

      if (!response.ok) throw new Error('Failed to delete post');

      console.log('🗑️ Post deleted');
      fetchPosts(); // Refresh posts
    } catch (err) {
      console.error('❌ Error deleting post:', err);
      alert('Failed to delete post. Please try again.');
    }
  };

  const handleDeleteReply = async (postId, replyId) => {
    if (!window.confirm('Are you sure you want to delete this reply?')) return;

    try {
      const response = await fetch(`${API_BASE_URL}/replies/${replyId}`, {
        method: 'DELETE'
      });

      if (!response.ok) throw new Error('Failed to delete reply');

      console.log('🗑️ Reply deleted');
      fetchPosts(); // Refresh posts
    } catch (err) {
      console.error('❌ Error deleting reply:', err);
      alert('Failed to delete reply. Please try again.');
    }
  };

  const togglePost = (postId) => {
    setExpandedPosts(prev => ({
      ...prev,
      [postId]: !prev[postId]
    }));
  };

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  };

  const getRoleBadgeColor = (role) => {
    switch (role) {
      case 'EXPERT':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'ADMIN':
        return 'bg-red-100 text-red-800 border-red-300';
      default:
        return 'bg-green-100 text-green-800 border-green-300';
    }
  };

  const getRoleLabel = (role) => {
    switch (role) {
      case 'EXPERT':
        return '👨‍💼 Expert';
      case 'ADMIN':
        return '👨‍💻 Admin';
      default:
        return '👨‍🌾 Farmer';
    }
  };

  // Update avatar for a user across all posts and replies
  const updateUserAvatarEverywhere = (email, newAvatar) => {
    setPosts(prevPosts => 
      prevPosts.map(post => {
        const updatedPost = { ...post };
        
        // Update post author avatar if matches
        if (post.authorEmail === email) {
          updatedPost.authorAvatar = newAvatar;
        }
        
        // Update all replies (main and nested) recursively
        const updateReplies = (replies) => {
          return replies.map(reply => {
            const updatedReply = { ...reply };
            
            // Update reply author avatar if matches
            if (reply.authorEmail === email) {
              updatedReply.authorAvatar = newAvatar;
            }
            
            // Update nested replies recursively
            if (reply.nestedReplies && reply.nestedReplies.length > 0) {
              updatedReply.nestedReplies = updateReplies(reply.nestedReplies);
            }
            
            return updatedReply;
          });
        };
        
        if (updatedPost.replies && updatedPost.replies.length > 0) {
          updatedPost.replies = updateReplies(updatedPost.replies);
        }
        
        return updatedPost;
      })
    );
  };

  // Profile Modal Component
  const ProfileModal = ({ profile, onClose }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [newAvatar, setNewAvatar] = useState(profile?.avatar || '');
    const isOwnProfile = profile?.email === user?.email;

    if (!profile) return null;

    const handleImageUpload = (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onloadend = () => {
          setNewAvatar(reader.result);
        };
        reader.readAsDataURL(file);
      }
    };

    const handleSaveProfilePicture = () => {
      // Update user in localStorage and context
      const updatedUser = { ...user, avatar: newAvatar };
      localStorage.setItem('user', JSON.stringify(updatedUser));
      
      // Update the profile modal display
      setSelectedProfile({ ...profile, avatar: newAvatar });
      
      // Update all posts and replies with the new avatar
      updateUserAvatarEverywhere(user.email, newAvatar);
      
      // Update user in auth context by re-setting it
      setIsEditing(false);
      
      console.log('✅ Profile picture updated everywhere!');
    };
    
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" onClick={onClose}>
        <div className="bg-white rounded-lg shadow-2xl p-8 max-w-sm w-11/12 transform transition-all" onClick={(e) => e.stopPropagation()}>
          <div className="flex justify-between items-start mb-4">
            <h2 className="text-2xl font-bold text-gray-800">Profile</h2>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-700 text-2xl">
              ✕
            </button>
          </div>
          
          <div className="text-center mb-6">
            <div className="relative inline-block mb-4">
              <img 
                src={isEditing ? newAvatar : profile.avatar} 
                alt={profile.name}
                className="w-32 h-32 rounded-full border-4 border-blue-500 shadow-md"
              />
              {isOwnProfile && isEditing && (
                <label className="absolute bottom-0 right-0 bg-blue-600 text-white rounded-full p-2 cursor-pointer hover:bg-blue-700 transition">
                  <input 
                    type="file" 
                    accept="image/*" 
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                  📷
                </label>
              )}
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">{profile.name}</h3>
            <p className="text-gray-600 mb-3">{profile.email}</p>
            <span className={`inline-block px-4 py-2 rounded-full text-sm font-bold border-2 ${getRoleBadgeColor(profile.role)}`}>
              {getRoleLabel(profile.role)}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-6 bg-gray-50 p-4 rounded-lg">
            <div className="text-center">
              <p className="text-gray-600 text-sm">Posts</p>
              <p className="text-2xl font-bold text-blue-600">{posts.filter(p => p.authorEmail === profile.email).length}</p>
            </div>
            <div className="text-center">
              <p className="text-gray-600 text-sm">Total Likes</p>
              <p className="text-2xl font-bold text-red-600">
                {posts.filter(p => p.authorEmail === profile.email).reduce((sum, p) => sum + (p.likedByEmails?.length || 0), 0)}
              </p>
            </div>
          </div>

          <div className="flex gap-2">
            {isEditing ? (
              <>
                <button 
                  onClick={handleSaveProfilePicture}
                  className="flex-1 px-4 py-2 bg-green-600 text-white font-bold rounded-lg hover:bg-green-700 transition"
                >
                  Save
                </button>
                <button 
                  onClick={() => {
                    setIsEditing(false);
                    setNewAvatar(profile.avatar);
                  }}
                  className="flex-1 px-4 py-2 bg-gray-400 text-white font-bold rounded-lg hover:bg-gray-500 transition"
                >
                  Cancel
                </button>
              </>
            ) : (
              <>
                {isOwnProfile && (
                  <button 
                    onClick={() => setIsEditing(true)}
                    className="flex-1 px-4 py-2 bg-purple-600 text-white font-bold rounded-lg hover:bg-purple-700 transition"
                  >
                    Edit Profile Pic
                  </button>
                )}
                <button 
                  onClick={onClose}
                  className={`${isOwnProfile ? 'flex-1' : 'w-full'} px-4 py-2 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition`}
                >
                  Close
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    );
  };

  if (!user) {
    return (
      <div className="pt-24 pb-16 bg-gradient-to-b from-blue-50 to-purple-50 min-h-screen">
        <div className="container mx-auto px-6">
          <div className="text-center py-20">
            <h1 className="text-4xl font-bold text-gray-800 mb-4">Community Platform</h1>
            <p className="text-xl text-gray-600 mb-8">Please login to join the community and participate in discussions</p>
            <a href="/login" className="inline-block px-8 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700">
              Go to Login
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-16 bg-gradient-to-b from-blue-50 to-purple-50 min-h-screen">
      <div className="container mx-auto px-6 max-w-4xl">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-5xl font-bold text-blue-800 mb-2">🌾 Community Platform</h1>
          <p className="text-gray-600 text-lg">Connect, Share, and Learn with Farmers & Experts</p>
          <p className="text-sm text-gray-500 mt-2">Welcome, <span className="font-bold text-blue-600">{user.name}</span>!</p>
        </div>

        {/* Create Post Section */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8 border-2 border-blue-200">
          <div className="flex items-center gap-4 mb-4">
            <img src={user.avatar || `https://i.pravatar.cc/150?u=${user.email}`} alt={user.fullName || user.name || user.email} className="w-12 h-12 rounded-full" />
            <div>
              <p className="font-bold text-gray-800">{user.fullName || user.name || user.email}</p>
              <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold border-2 ${getRoleBadgeColor(user.role)}`}>
                {getRoleLabel(user.role)}
              </span>
            </div>
          </div>
          
          <form onSubmit={handlePostSubmit}>
            <textarea
              value={postContent}
              onChange={(e) => setPostContent(e.target.value)}
              placeholder="Share your thoughts, questions, or experiences with the community..."
              className="w-full p-4 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none resize-none"
              rows="4"
            />
            <div className="flex justify-end mt-4">
              <button
                type="submit"
                className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold rounded-lg hover:shadow-lg transform hover:scale-105 transition-all"
              >
                <FiSend size={18} />
                Post to Community
              </button>
            </div>
          </form>
        </div>

        {/* Posts Feed */}
        <div className="space-y-6">
          {loading ? (
            <div className="text-center py-16 bg-white rounded-lg shadow-md border-2 border-gray-200">
              <p className="text-gray-600 text-lg font-semibold">⏳ Loading posts...</p>
              <p className="text-gray-500 text-sm mt-2">Backend is initializing...</p>
            </div>
          ) : error ? (
            <div className="text-center py-16 bg-red-50 rounded-lg shadow-md border-2 border-red-200">
              <p className="text-red-600 text-lg font-semibold">❌ {error}</p>
              <button 
                onClick={fetchPosts}
                className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Retry
              </button>
            </div>
          ) : posts.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-lg shadow-md border-2 border-gray-200">
              <FiMessageCircle className="mx-auto text-gray-400 mb-4" size={48} />
              <p className="text-gray-600 text-lg font-semibold">No posts yet. Be the first to share! 🚀</p>
            </div>
          ) : (
            posts.map(post => (
              <div key={post.id} className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-blue-500">
                {/* Post Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-4 flex-1 cursor-pointer" onClick={() => setSelectedProfile({ name: post.authorName, email: post.authorEmail, avatar: post.authorAvatar, role: post.authorRole })}>
                    <img src={post.authorAvatar} alt={post.authorName} className="w-14 h-14 rounded-full hover:ring-2 hover:ring-blue-500 transition" />
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <h3 className="font-bold text-lg text-gray-800 hover:text-blue-600 transition">{post.authorName}</h3>
                        <span className={`px-3 py-1 rounded-full text-xs font-bold border-2 ${getRoleBadgeColor(post.authorRole)}`}>
                          {getRoleLabel(post.authorRole)}
                        </span>
                      </div>
                      <p className="text-sm text-gray-500">{formatTime(post.timestamp)}</p>
                    </div>
                  </div>
                  
                  {(user.email === post.authorEmail || user.role === 'ADMIN') && (
                    <button
                      onClick={() => handleDeletePost(post.id)}
                      className="text-red-600 hover:text-red-800 hover:bg-red-50 p-2 rounded transition"
                      title="Delete post"
                    >
                      <FiTrash2 size={20} />
                    </button>
                  )}
                </div>

                {/* Post Content */}
                <p className="text-gray-700 mb-4 whitespace-pre-wrap">{post.content}</p>

                {/* Post Actions */}
                <div className="flex items-center gap-6 mb-4 pb-4 border-b border-gray-200">
                  <div className="relative group">
                    <button
                      onClick={() => handleLikePost(post.id)}
                      className={`flex items-center gap-2 transition ${
                        post.likedByEmails?.includes(user?.email)
                          ? 'text-red-600'
                          : 'text-gray-600 hover:text-red-600'
                      }`}
                      title={getLikedByText(post.likedByEmails)}
                    >
                      <FiHeart size={18} fill={post.likedByEmails?.includes(user?.email) ? 'currentColor' : 'none'} />
                      <span className="font-semibold">{post.likedByEmails?.length || 0}</span>
                    </button>
                    {post.likedByEmails?.length > 0 && (
                      <div className="absolute bottom-full left-0 mb-2 bg-gray-800 text-white text-xs rounded py-2 px-3 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                        {getLikedByText(post.likedByEmails)}
                      </div>
                    )}
                  </div>

                  <button
                    onClick={() => togglePost(post.id)}
                    className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition"
                  >
                    <FiMessageCircle size={18} />
                    <span>{post.replies?.length || 0} Replies</span>
                  </button>
                </div>

                {/* Replies Section */}
                {expandedPosts[post.id] && (
                  <div className="mb-4">
                    {/* Replies List */}
                    <div className="bg-gray-50 rounded-lg p-4 mb-4 max-h-96 overflow-y-auto space-y-3">
                      {!post.replies || post.replies.length === 0 ? (
                        <p className="text-gray-500 text-sm text-center py-4">No replies yet. Be the first to reply!</p>
                      ) : (
                        post.replies.map(reply => (
                          <NestedReply
                            key={reply.id}
                            reply={reply}
                            postId={post.id}
                            depth={0}
                          />
                        ))
                      )}
                    </div>

                    {/* Main Reply Input */}
                    {(!replyingTo || replyingTo?.postId !== post.id) ? (
                      <div className="flex gap-2 transition-all duration-200">
                        <img src={user.avatar || `https://i.pravatar.cc/150?u=${user.email}`} alt={user.fullName} className="w-10 h-10 rounded-full" />
                        <div className="flex-1 flex gap-2">
                          <input
                            type="text"
                            placeholder="Write a reply to this post..."
                            value={replyContent[post.id] || ''}
                            onChange={(e) => setReplyContent(prev => ({ ...prev, [post.id]: e.target.value }))}
                            onFocus={() => setMainReplyFocused(post.id)}
                            onBlur={() => setMainReplyFocused(null)}
                            onKeyPress={(e) => {
                              if (e.key === 'Enter' && !e.shiftKey) {
                                e.preventDefault();
                                handleReplySubmit(post.id);
                              }
                            }}
                            className={`flex-1 p-2 border-2 rounded-lg focus:outline-none text-sm transition-all ${mainReplyFocused === post.id ? 'border-blue-500 bg-blue-50' : 'border-gray-300'}`}
                          />
                          <button
                            onClick={() => handleReplySubmit(post.id)}
                            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 active:scale-95 transition-all flex items-center gap-2 font-semibold"
                          >
                            <FiSend size={16} />
                            Send
                          </button>
                        </div>
                      </div>
                    ) : null}
                  </div>
                )}
              </div>
            ))
          )}
        </div>

        {/* Profile Modal */}
        <ProfileModal profile={selectedProfile} onClose={() => setSelectedProfile(null)} />
      </div>
    </div>
  );
};

export default CommunityPage;
