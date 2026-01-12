import React from "react";
import styled from "styled-components";

import Topbar from "../Topbar";
import Feed from "../Feed";
import Rightbar from "../Rightbar";

import "react-notifications/lib/notifications.css";

function Home({ rerenderFeed, onChange }) {
  return (
    <>
      <Topbar rerenderFeed={rerenderFeed} onChange={onChange} />

      <HomeContainer>
        <Feed rerenderFeed={rerenderFeed} onChange={onChange} />
        <Rightbar />
      </HomeContainer>
    </>
  );
}

export default Home;

/* ================== STYLED COMPONENT ================== */

const HomeContainer = styled.div`
  display: flex;
  width: 100%;
  justify-content: center;
  gap: 24px;

  @media (max-width: 900px) {
    justify-content: flex-start;
  }
`;
