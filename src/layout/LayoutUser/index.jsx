import { Button, Layout } from "antd";
import { useState } from "react";
import {
  HomeOutlined,
  MenuUnfoldOutlined,
  MenuFoldOutlined,
  LogoutOutlined,
} from "@ant-design/icons";
import { Link, Outlet } from "react-router-dom";
import MenuSiderUser from "../../components/MenuSider/MenuSiderUser";

import "./LayoutUser.scss"
const { Sider, Content } = Layout;

function LayoutUser() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <>
      <Layout className="layout-user">
        <header className="header-user">
          <div
            className={
              "header-user__logoUser " + (collapsed && "header-user__logoUser--collapsed")
            }
          >
            {collapsed ? "US" : "User Manage"}
          </div>
          <div className="header-user__nav">
            <div className="header-user__nav--left">
              <div
                className="header-user__collapse"
                onClick={() => setCollapsed(!collapsed)}
              >
                {collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
              </div>
            </div>
            <div className="header-user__nav--right">
              <Link to="/">
                <Button icon={<HomeOutlined />} size="large" className="button">
                  Trang chủ
                </Button>
                
              </Link>
              <Link to="/auth/logout">
                <Button
                  icon={<LogoutOutlined />}
                  size="large"
                  className="button"
                >
                  Đăng xuất
                </Button>
              </Link>
            </div>
          </div>
        </header>
        <Layout>
          <Sider className="sider-user" collapsed={collapsed} theme="light">
            <MenuSiderUser  />
          </Sider>
          <Content className="content">
            <Outlet />
          </Content>
        </Layout>
      </Layout>
    </>
  );
}

export default LayoutUser;
