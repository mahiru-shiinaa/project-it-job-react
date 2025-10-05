import { useCallback, useEffect, useRef, useState } from "react";
import { getSentCvs } from "../../../services/userServices";
import { Button, message, Table, Tag, Tooltip } from "antd";
import { Link } from "react-router-dom";
import { EyeOutlined } from "@ant-design/icons";
import getColumnSearchProps from "../../../helpers/getColumnSearchProps";
import WithdrawSentCV from "./WithdrawSentCV";

function SentCVList({ className = "" }) {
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
      const result = await getSentCvs();
      if (result) {
        const formattedData = result.map((item) => ({
          ...item,
          jobName: item.idJob?.name || "N/A", // ✅ Lấy tên job
          companyName: item.idCompany?.companyName || "N/A", // ✅ Lấy tên công ty
          createdAt: new Date(item.createdAt).toLocaleString(),
        }));
        setData(formattedData.reverse());
      }
    } catch (err) {
      messageApi.open({
        type: "error",
        content: err.response?.data?.message || "Không thể lấy thông tin",
      });
    }
  }, [messageApi]);

  useEffect(() => {
    fetchApi();
  }, [fetchApi]);

  const handleTableChange = (pagination) => {
    setPagination(pagination);
  };

  const handleReload = () => {
    fetchApi();
  };

  // Render status với màu sắc tương ứng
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
      dataIndex: "jobName",
      key: "jobName",
      ...getColumnSearchProps(
        "jobName",
        searchText,
        setSearchText,
        searchedColumn,
        setSearchedColumn,
        searchInput
      ),
    },
    {
      title: "Tên công ty",
      dataIndex: "companyName",
      key: "companyName",
      ...getColumnSearchProps(
        "companyName",
        searchText,
        setSearchText,
        searchedColumn,
        setSearchedColumn,
        searchInput
      ),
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
      width: 150,
      align: "center",
      render: (_, record) => (
        <>
          <Link to={`/user/sent-cvs/detail/${record._id}`}>
            <Tooltip title="Chi tiết">
              <Button
                style={{ marginRight: "10px" }}
                icon={<EyeOutlined />}
                color="cyan"
                variant="outlined"
              />
            </Tooltip>
          </Link>
          <WithdrawSentCV record={record} handleReload={handleReload} />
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

export default SentCVList;
