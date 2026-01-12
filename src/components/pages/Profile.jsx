import React, { useEffect, useContext, useState } from "react";
import styled from "styled-components";
import { FiSettings } from "react-icons/fi";
import { useParams } from "react-router-dom";
import axios from "axios";

import Topbar from "../Topbar";
import Modal from "../UI/Modal";
import EditProfile from "../EditProfile";
import { AuthContext } from "../../contexts/AuthContext/AuthContext";
import Intercept from "../../Tools/refrech";

function Profile({ rerenderFeed, onChange }) {
  const { username } = useParams();
  const { user: currentUser, dispatch } = useContext(AuthContext);

  const [posts, setPosts] = useState([]);
  const [followed, setFollowed] = useState(false);
  const [showEditProfile, setShowEditProfile] = useState(false);
  const [user, setUser] = useState({
    followers: [],
    followings: [],
  });

  /* ================= AXIOS JWT ================= */
  const axiosJWT = axios.create();
  Intercept(axiosJWT);

  /* ================= FOLLOW STATE ================= */
  useEffect(() => {
    if (user?._id && currentUser?.data?.followings) {
      setFollowed(currentUser.data.followings.includes(user._id));
    }
  }, [user._id, currentUser.data.followings]);

  /* ================= FETCH USER + POSTS ================= */
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const userRes = await axios.get(
          `http://localhost:8000/api/user/u/${username}`
        );
        setUser(userRes.data.user);

        const postRes = await axios.get(
          `http://localhost:8000/api/article/u/${username}`
        );
        setPosts(
          postRes.data.sort(
            (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
          )
        );
      } catch (err) {
        console.error("Profile fetch error", err);
      }
    };

    fetchProfile();
  }, [username]);

  /* ================= FOLLOW / UNFOLLOW ================= */
  const followHandler = async () => {
    try {
      const url = followed
        ? `/api/user/${username}/unfollow`
        : `/api/user/${username}/follow`;

      await axiosJWT.put(
        `http://localhost:8000${url}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${currentUser.accessToken}`,
          },
        }
      );

      dispatch({
        type: followed ? "UNFOLLOW" : "FOLLOW",
        payload: user._id,
      });

      setFollowed((prev) => !prev);
    } catch (err) {
      console.error("Follow error", err);
    }
  };

  return (
    <>
      {showEditProfile && (
        <Modal onClose={() => setShowEditProfile(false)}>
          <EditProfile onClose={() => setShowEditProfile(false)} />
        </Modal>
      )}

      <Topbar rerenderFeed={rerenderFeed} onChange={onChange} />

      <ProfileContainer>
        <div className="profileWrapper">
          <div className="profilePicture">
            <img
              src={user.profilePicture}
              alt=""
              className="ProfilePictureImg"
            />
          </div>

          <div className="profileData">
            <div className="profileSettings">
              <span className="profileSettingsUsername">
                {user.username}
              </span>

              {currentUser.data.username === username ? (
                <>
                  <button
                    className="profileSettingsButton"
                    onClick={() => setShowEditProfile(true)}
                  >
                    Edit profile
                  </button>
                  <FiSettings className="profileSettingsIcon" />
                </>
              ) : (
                <button
                  className="rightbarFollowButton"
                  onClick={followHandler}
                >
                  {followed ? "Unfollow" : "Follow"}
                </button>
              )}
            </div>

            <div className="profileInfo">
              <span>{posts.length} Posts</span>
              <span>{user.followers.length} Followers</span>
              <span>{user.followings.length} Following</span>
            </div>

            <div className="profileBio">
              <span className="profileBioUsername">{user.username}</span>
              <span className="profileBioBio">{user.description}</span>
            </div>
          </div>
        </div>
      </ProfileContainer>

      <ProfilePosts>
        <div className="postsWrapper">
          {posts.map((p) => (
            <div key={p._id} className="profilePostWrapper">
              <div className="profilePost">
                <img
                  src={
                    p.imgurl ||
                    "http://localhost:3000/images/defaultpost.jpg"
                  }
                  alt=""
                  className="profilePostImg"
                />
              </div>
            </div>
          ))}
        </div>
      </ProfilePosts>
    </>
  );
}

export default Profile;
