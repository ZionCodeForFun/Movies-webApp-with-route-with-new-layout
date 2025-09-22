import styled from "styled-components";
import React from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { LaptopOutlined, UserOutlined } from "@ant-design/icons";
import { Breadcrumb, Layout, Menu, theme } from "antd";

const { Header, Content, Footer, Sider } = Layout;

const items1 = ["1", "2", "3"].map((key) => ({
  key,
  label: `nav ${key}`,
}));

const UserDashBoard = () => {
  const navigate = useNavigate();
  const {
    token: { borderRadiusLG },
  } = theme.useToken();

  const items2 = [
    {
      key: "profile",
      icon: <UserOutlined />,
      label: "Profile",
      onClick: () => navigate("profile"),
    },
    {
      key: "movies",
      icon: <LaptopOutlined />,
      label: "All Movies",
      onClick: () => navigate(""),
    },
  ];

  return (
    <UserDashboardStyle>
      <Layout className="Layout_Holder">
        <Header style={{ display: "flex", alignItems: "center" }}>
          <div className="demo-logo" />
          <Menu
            theme="dark"
            mode="horizontal"
            defaultSelectedKeys={["2"]}
            items={items1}
            style={{ flex: 1, minWidth: 0 }}
          />
        </Header>

        <div style={{ padding: "0 48px" }}>
          <Breadcrumb
            style={{ margin: "16px 0" }}
            items={[{ title: "Home" }, { title: "List" }, { title: "App" }]}
          />

          <Layout
            style={{
              padding: "24px 0",
              background: "black",
              borderRadius: borderRadiusLG,
            }}
          >
            <Sider style={{ background: "black" }} width={200}>
              <Menu
                mode="inline"
                defaultSelectedKeys={["profile"]}
                style={{ height: "100%" }}
                items={items2}
              />
            </Sider>

            <Content
              style={{ padding: "0 24px", minHeight: 280, background: "black" }}
            >
              <Outlet />
            </Content>
          </Layout>
        </div>

        <Footer style={{ textAlign: "center" }}>
          Ant Design ©{new Date().getFullYear()} Created by Ant UED
        </Footer>
      </Layout>
    </UserDashboardStyle>
  );
};

export default UserDashBoard;

const UserDashboardStyle = styled.div`
  width: 100%;
  height: 100%;

  .Layout_Holder {
    width: 100%;
    height: 100%;
  }
`;
