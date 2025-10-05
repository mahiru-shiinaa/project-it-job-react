import { useTitle } from "../../../hooks/useTitle";
import SentCVList from "./SentCVList";

function SentCVManage() {
  useTitle("Quản lý CV đã gửi / IT Job");

  return (
    <>
      <h1>Danh sách CV đã gửi</h1>
      <SentCVList className="mt-20" />
    </>
  );
}

export default SentCVManage;