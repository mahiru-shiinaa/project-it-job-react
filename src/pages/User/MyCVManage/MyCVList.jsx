import { useCallback, useEffect, useRef, useState } from "react";
import { getMyCvs } from "../../../services/userServices";
import { Button, message, Table, Tooltip } from "antd";
import { Link } from "react-router-dom";
import { EyeOutlined } from "@ant-design/icons";
import getColumnSearchProps from "../../../helpers/getColumnSearchProps";
import MyCVEdit from "./MyCVEdit";
import MyCVDelete from "./MyCVDelete";

function MyCVList({ className = "", reload }) {
  const [data, setData] = useState([]);
  const [messageApi, contextHolder] = message.useMessage();
  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 5,
    showSizeChanger: true,
    pageSizeOptions: ["5", "10", "20", "50"],
    showQuickJumper: true,
  });

  const [searchText, setSearchText] = useState("");
  const [searchedColumn, setSearchedColumn] = useState("");
  const searchInput = useRef(null);

const fetchApi = useCallback(async () => {
  try {
    const result = await getMyCvs();
    if (result) {
      const formattedData = result.cvs.map(item => ({
        ...item,
        createdAt: new Date(item.createdAt).toLocaleString(),
        updatedAt: new Date(item.updatedAt).toLocaleString(),
      }));
      setData(formattedData);
    }
  } catch (err) {
    messageApi.open({
      type: "error",
      content: err.response?.data?.message || "Không thể lấy thông tin",
    });
  }
}, [ setData, messageApi]);

useEffect(() => {
  fetchApi();
}, [fetchApi, reload]);



  const handleTableChange = (pagination) => {
    setPagination(pagination);
  };

  const handleReload = () => {
    fetchApi();
  };

  const columns = [
    {
      title: "STT",
      dataIndex: "",
      key: "stt",
      render: (_, __, index) =>
        (pagination.current - 1) * pagination.pageSize + index + 1,
    },
    {
      title: "Tên CV",
      dataIndex: "cvName",
      key: "cvName",
      ...getColumnSearchProps(
        "cvName",
        searchText,
        setSearchText,
        searchedColumn,
        setSearchedColumn,
        searchInput
      ),
    },
    {
      title: "Ngày tạo",
      dataIndex: "createdAt",
      key: "createdAt",
      sorter: (a, b) => new Date(a.createdAt) - new Date(b.createdAt),
    },
    {
      title: "Ngày cập nhật",
      dataIndex: "updatedAt",
      key: "updatedAt",
      sorter: (a, b) => new Date(a.updatedAt) - new Date(b.updatedAt),
    },
    {
      title: "Hành động",
      dataIndex: "",
      key: "action",
      width: 200,
      align: "center",
      render: (_, record) => (
        <>
          <Link to={`/user/my-cvs/detail/${record._id}`}>
            <Tooltip title="Chi tiết">
              <Button
                style={{ marginRight: "10px" }}
                icon={<EyeOutlined />}
                color="cyan"
                variant="outlined"
              />
            </Tooltip>
          </Link>
          <MyCVEdit record={record} handleReload={handleReload} />
          <MyCVDelete record={record} handleReload={handleReload} />
        </>
      ),
    },
  ];

  return (
    <>
      {contextHolder}
      <div className={className}>
        <Table
          columns={columns}
          dataSource={data}
          rowKey={"_id"}
          pagination={pagination}
          onChange={handleTableChange}
        />
      </div>
    </>
  );
}

export default MyCVList;