import { Button } from "antd";
import { Link, Outlet } from "react-router-dom";
import Container from "../../components/Container";
import "./LayoutDefault.scss";
import { LogoutOutlined, UserSwitchOutlined } from "@ant-design/icons";
import { useSelector } from "react-redux";
function LayoutDefault() {
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const user = useSelector((state) => state.auth.user);
  // Kiểm tra xem user là company hay user dựa vào field có trong object
  const isCompany = user?.companyName !== undefined;
  return (
    <>
      <header>
        <div className="header__logodefault">
          <Link to="/">IT Jobs</Link>
        </div>
        <div className="menu">
          <nav>
            {isAuthenticated ? (
              <>
                
                  <Link to={isCompany ? "/admin" : "/user"}>
                    <Button
                      size="large"
                      icon={<UserSwitchOutlined />}
                      className="button"
                    >
                      Quản lý
                    </Button>
                  </Link>
                
                <Link to="/auth/logout">
                  <Button
                    size="large"
                    className="button"
                    icon={<LogoutOutlined />}
                  >
                    Đăng xuất
                  </Button>
                </Link>
              </>
            ) : (
              <>
                <Link to="/company/auth/register">
                  <Button type="link" size="large" className="button">
                    Muốn đăng tin?, Đăng ký làm nhà tuyển dụng ngay!
                  </Button>
                </Link>

                <Link to="/user/auth/login">
                  <Button size="large" className="button">
                    Đăng nhập
                  </Button>
                </Link>
                <Link to="/user/auth/register">
                  <Button size="large" className="button" type="primary">
                    Đăng ký
                  </Button>
                </Link>
              </>
            )}
          </nav>
        </div>
      </header>
      <main>
        <Container>
          <Outlet />
        </Container>
      </main>
      <footer>
        <p>Copyright © 2025 by hieuj2k4.</p>
      </footer>
    </>
  );
}

export default LayoutDefault;
