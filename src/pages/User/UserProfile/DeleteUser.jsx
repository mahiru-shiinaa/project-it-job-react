import { Button, message, Modal } from "antd";
import { useState } from "react";
import DeleteAccountForm from "../../../components/Form/DeleteAccountForm";
import { deleteAccountUser } from "../../../services/userServices";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { fetchUser } from "../../../redux/actions/auth.action";

function DeleteUser() {
  const [open, setOpen] = useState(false);
  const [messageApi, contextHolder] = message.useMessage();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleDelete = async () => {
    try {
      const res = await deleteAccountUser();
      messageApi.open({
        type: "success",
        content: res.message || "Xóa tài khoản thành công",
      });
      setTimeout(() => {
        dispatch(fetchUser());
        navigate("/");
      }, 2000);
      setOpen(false);
    } catch (err) {
      messageApi.open({
        type: "error",
        content: err.response?.data?.message || "Không thể xóa tài khoản",
      });
    }
  };

  return (
    <>
      {contextHolder}
      <Button
        type="primary"
        className="mr-10"
        danger
        onClick={() => setOpen(true)}
      >
        Xóa tài khoản
      </Button>

      <Modal
        centered
        open={open}
        footer={null}
        onCancel={() => setOpen(false)}
        width={{
          xs: "90%",
          sm: "80%",
          md: "30%",
          lg: "30%",
          xl: "30%",
          xxl: "30%",
        }}
      >
        <DeleteAccountForm
          onDelete={handleDelete}
          onCancel={() => setOpen(false)}
        />
      </Modal>
    </>
  );
}

export default DeleteUser;