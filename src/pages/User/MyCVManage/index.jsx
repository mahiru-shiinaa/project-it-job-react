import { Button } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import { useTitle } from "../../../hooks/useTitle";
import { useState } from "react";
import MyCVList from "./MyCVList";
import MyCVCreate from "./MyCVCreate";

function MyCVManage() {
  useTitle("Quản lý CV cá nhân / IT Job");
  const [openCreate, setOpenCreate] = useState(false);
  const [reload, setReload] = useState(false);

  const handleReload = () => {
    setReload(!reload);
  };

  return (
    <>
      <h1>Danh sách CV của tôi</h1>
      <Button 
        icon={<PlusOutlined />} 
        onClick={() => setOpenCreate(true)}
      >
        Tạo CV mới
      </Button>
      
      <MyCVList className="mt-20" reload={reload} />
      
      <MyCVCreate 
        open={openCreate}
        onClose={() => setOpenCreate(false)}
        onSuccess={handleReload}
      />
    </>
  );
}

export default MyCVManage;
