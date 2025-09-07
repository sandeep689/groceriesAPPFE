import React from "react";
import { Dropdown, Menu, Avatar, message } from "antd";
import { UserOutlined, SettingOutlined, LogoutOutlined, LoginOutlined } from "@ant-design/icons";
interface profile{
    isLoggedIn:boolean
    handleLogout: () => void;
    handleLogin: () => void;
    addProduct:() => void;
}
const ProfileDropdown = (props:profile) => {
    const {isLoggedIn, handleLogout, handleLogin,addProduct} = props
  const handleMenuClick = (e: { key: unknown; }) => {
    switch (e.key) {
      case "login":
        message.info("Redirect to login");
        break;
      case "logout":
        message.info("Logging out...");
        break;
      case "settings":
        message.info("Opening settings...");
        break;
      default:
        break;
    }
  };


  const menu = (
    <Menu onClick={handleMenuClick}>
      {isLoggedIn ? (
        <>
          <Menu.Item key="settings" icon={<SettingOutlined /> } onClick={addProduct} >
            Add Product
          </Menu.Item>
          <Menu.Item key="logout" icon={<LogoutOutlined /> } onClick={handleLogout}>
            Logout
          </Menu.Item>
          <Menu.Item key="login" icon={<LoginOutlined />}>
          Login
        </Menu.Item>
        </>
      ) : (
        <Menu.Item key="login" icon={<LoginOutlined />} onClick={handleLogin}  >
          Login
        </Menu.Item>
      )}
    </Menu>
  );

  return (
    <Dropdown overlay={menu} trigger={['click']} placement="bottomRight">
      <Avatar
        size="large"
        icon={<UserOutlined />}
        style={{ cursor: "pointer" }}
      />
    </Dropdown>
  );
};

export default ProfileDropdown;
