/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useRef, useState } from "react";
import { getListCVToCompany } from "../../services/cvServices";
import { getJobByCompany } from "../../services/jobServices";
import { Button, message, Table, Tag } from "antd";
import DeleteCV from "./DeleteCV";
import ReplyCV from "./ReplyCV";
import { EyeOutlined } from "@ant-design/icons";
import { Link } from "react-router-dom";
import getColumnSearchProps from "../../helpers/getColumnSearchProps";

function CVList(props) {
  const { className = "" } = props;
  const [data, setData] = useState([]);
  const [messageApi, contextHolder] = message.useMessage();
  const [searchText, setSearchText] = useState("");
  const [searchedColumn, setSearchedColumn] = useState("");
  const searchInput = useRef(null);
  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 5,
    showSizeChanger: true,
    pageSizeOptions: ["5", "10", "20", "50"],
    showQuickJumper: true,
  });

  const handleTableChange = (pagination) => {
    setPagination(pagination);
  };

  const fetchApi = async () => {
    try {
      const result = await getListCVToCompany();
      const job = await getJobByCompany();
      if (result) {
        const newData = result.map((item) => {
          const jobItem = job.find((job) => job._id === item.idJob);
          return {
            ...item,
            createdAt: new Date(item.createdAt).toLocaleString(),
            nameJob: jobItem ? jobItem.name : "Chưa có tên",
          };
        });
        setData(newData.reverse());
      }
    } catch (err) {
      messageApi.open({
        type: "error",
        content: err.response?.data?.message || "Không thể lấy thông tin",
      });
    }
  };

  useEffect(() => {
    fetchApi();
  }, []);

  const handleReload = () => {
    fetchApi();
  };

  // Render status với màu sắc mới
  const renderStatus = (status) => {
    const statusConfig = {
      unread: { color: "orange", text: "Chưa đọc" },
      read: { color: "blue", text: "Đã đọc" },
      replied: { color: "green", text: "Đã phản hồi" },
    };

    const config = statusConfig[status] || { color: "default", text: status };

    return (
      <Tag color={config.color} key={status}>
        {config.text}
      </Tag>
    );
  };

  const columns = [
    {
      title: "STT",
      dataIndex: "",
      key: "stt",
      width: 60,
      render: (_, __, index) =>
        (pagination.current - 1) * pagination.pageSize + index + 1,
    },
    {
      title: "Tên Job",
      dataIndex: "nameJob",
      key: "nameJob",
      ...getColumnSearchProps(
        "nameJob",
        searchText,
        setSearchText,
        searchedColumn,
        setSearchedColumn,
        searchInput
      ),
    },
    {
      title: "Tên ứng viên",
      dataIndex: "name",
      key: "name",
      ...getColumnSearchProps(
        "name",
        searchText,
        setSearchText,
        searchedColumn,
        setSearchedColumn,
        searchInput
      ),
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "Số điện thoại",
      dataIndex: "phone",
      key: "phone",
    },
    {
      title: "Ngày gửi",
      dataIndex: "createdAt",
      key: "createdAt",
      sorter: (a, b) => new Date(a.createdAt) - new Date(b.createdAt),
    },
    {
      title: "Trạng thái",
      dataIndex: "status",
      key: "status",
      align: "center",
      filters: [
        { text: "Chưa đọc", value: "unread" },
        { text: "Đã đọc", value: "read" },
        { text: "Đã phản hồi", value: "replied" },
      ],
      onFilter: (value, record) => record.status === value,
      render: renderStatus,
    },
    {
      title: "Hành động",
      dataIndex: "",
      key: "action",
      width: 200,
      align: "center",
      render: (_, record) => (
        <>
          <Link to={`/detail-cv/${record._id}`}>
            <Button
              icon={<EyeOutlined />}
              style={{ marginRight: "10px" }}
              color="cyan"
              variant="outlined"
            />
          </Link>
          <ReplyCV record={record} handleReload={handleReload} />
          <DeleteCV record={record} handleReload={handleReload} />
        </>
      ),
    },
  ];

  return (
    <>
      {contextHolder}
      <Table
        dataSource={data}
        columns={columns}
        rowKey={"_id"}
        pagination={pagination}
        onChange={handleTableChange}
        className={className}
      />
    </>
  );
}

export default CVList;