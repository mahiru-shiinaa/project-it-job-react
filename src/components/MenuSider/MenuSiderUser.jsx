import { Menu } from "antd";
import { Link, useLocation } from "react-router-dom";
import {
  MergeCellsOutlined,
  UserSwitchOutlined,
  UnorderedListOutlined,
} from "@ant-design/icons";
function MenuSiderUser() {

  const location = useLocation();

  const items = [
    {
      label: <Link to="/user">Trang cá nhân</Link>,
      icon: <MergeCellsOutlined />,
      key: "/user/profile",
    },
    {
      label: <Link to="/user/my-cvs">Quản lý CV Cá nhân</Link>,
      icon: <UserSwitchOutlined />,
      key: "/user/my-cvs",
    },
    {
      label: <Link to="/user/sent-cvs">Quản lý CV đã gửi</Link>,
      icon: <UnorderedListOutlined />,
      key: "/user/sent-cvs",
    },
  ];

  return (
    <>
      <Menu
        theme="light"
        mode="inline"
        selectedKeys={location.pathname}
        items={items}
      />
    </>
  );
}

export default MenuSiderUser;
