import styled from "styled-components";

import { useNavigate } from "react-router-dom";

const Landing = () => {
  const nav = useNavigate();
  return (
    <LandingStyle>
      <article className="landing_Wrapper">
        <header>
          <h2>Z-Movie</h2>
          <div className="membership_Input">
            <input
              type="text"
              placeholder="Search  Movies/ TV Show"
              name="Search"
            />
            <button onClick={() => nav("/login")}>Get Started</button>
          </div>
          <button onClick={() => nav("/login")}>Sign in</button>
        </header>

        <section className="Hero">
          <article className="Hero_Wraper">
            <h2>
              Unlimited <span>movies</span>, TV <br />
              shows, and more
            </h2>
            <span>Starts at ₦1,500. Cancel anytime.</span>
          </article>
        </section>
      </article>
    </LandingStyle>
  );
};

export default Landing;

const LandingStyle = styled.div`
  width: 100%;
  height: 100vh;
  background: linear-gradient(to bottom, rgba(0, 0, 0, 0.531)),
    url("https://pacdn.aoneroom.com/image/2025/04/28/c1e3887d96da468b075f1445e1519d69.jpg");
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 1rem;
  background-position: center;
  background-repeat: no-repeat;
  background-size: cover;

  .landing_Wrapper {
    width: 80%;
    height: 100%;
    display: flex;
    align-items: center;
    flex-direction: column;

    header {
      width: 100%;
      height: 5rem;
      display: flex;
      align-items: center;
      justify-content: space-between;

      .membership_Input {
        width: 60%;
        height: 3rem;
        display: flex;
        align-items: center;
        gap: 1rem;

        input {
          width: 80%;
          height: 90%;
          padding-left: 1rem;
          border: 1px solid gray;
          border-radius: 0.2rem;
          background-color: rgb(115, 116, 117, 0.5);
          outline: none;
          color: white;
        }
        button {
          width: 20%;
          height: 90%;
          color: white;
          background-color: orange;
          cursor: pointer;
          border: none;
          border-radius: 0.2rem;
          font-size: 1.3rem;
          font-weight: bold;
          transition: all 350ms ease-in-out;

          &:hover {
            background-color: darkred;
          }
        }
      }
      h2 {
        color: #2ff58b;
        font-size: 1.7rem;
      }

      button {
        width: 6rem;
        height: 2.5rem;
        color: white;
        background-color: #2ff58b;
        border-radius: 0.2rem;
        border: none;
        cursor: pointer;
        transition: all 350ms ease-in-out;

        &:hover {
          background-color: darkred;
        }
      }
    }

    .Hero {
      width: 100%;
      height: 90%;
      display: flex;
      align-items: center;

      .Hero_Wraper {
        width: 100%;
        height: 80%;
        color: white;
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: 2rem;
        align-items: center;

        h2 {
          font-size: 5.5rem;
          text-align: center;

          span {
            color: orange;
          }
        }
      }
    }
  }
`;
